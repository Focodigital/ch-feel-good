import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ArrowLeft, Save, Plus, Trash2, Pencil, Image, Type, MapPin, Package, Upload } from 'lucide-react';
import { toast } from 'sonner';

function FileUpload({ value, onChange, label }) {
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    onChange(file_url);
    setUploading(false);
  };

  return (
    <div>
      <Label className="text-xs text-gray-500">{label}</Label>
      <div className="mt-1 flex items-center gap-3">
        {value && <img src={value} alt="" className="h-12 w-12 object-contain rounded border bg-gray-50" />}
        <label className="cursor-pointer flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors text-sm">
          <Upload className="w-4 h-4" />
          {uploading ? 'Enviando...' : 'Enviar arquivo'}
          <input type="file" className="hidden" onChange={handleFileChange} accept="image/*,video/*" />
        </label>
        <Input value={value || ''} onChange={e => onChange(e.target.value)} placeholder="Ou cole a URL" className="flex-1 text-xs" />
      </div>
    </div>
  );
}

export default function Admin() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const queryClient = useQueryClient();

  useEffect(() => {
    async function check() {
      const authed = await base44.auth.isAuthenticated();
      if (!authed) {
        base44.auth.redirectToLogin(window.location.href);
        return;
      }
      const user = await base44.auth.me();
      if (user?.role !== 'admin') {
        window.location.href = createPageUrl('Home');
        return;
      }
      setIsAdmin(true);
      setLoading(false);
    }
    check();
  }, []);

  const { data: siteContents = [] } = useQuery({
    queryKey: ['admin-content'],
    queryFn: () => base44.entities.SiteContent.list(),
    enabled: isAdmin,
  });

  const { data: products = [] } = useQuery({
    queryKey: ['admin-products'],
    queryFn: () => base44.entities.Product.list(),
    enabled: isAdmin,
  });

  const { data: stores = [] } = useQuery({
    queryKey: ['admin-stores'],
    queryFn: () => base44.entities.StoreLocation.list(),
    enabled: isAdmin,
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-3 border-[#1B5E3B]/30 border-t-[#1B5E3B] rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to={createPageUrl('Home')} className="text-gray-400 hover:text-gray-600">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-lg font-bold text-[#1B5E3B]">Painel Administrativo</h1>
          </div>
          <Link to={createPageUrl('Home')}>
            <Button variant="outline" size="sm">Ver Site</Button>
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <Tabs defaultValue="content">
          <TabsList className="mb-8 bg-white">
            <TabsTrigger value="content" className="gap-2"><Type className="w-4 h-4" /> Conteúdo do Site</TabsTrigger>
            <TabsTrigger value="products" className="gap-2"><Package className="w-4 h-4" /> Produtos</TabsTrigger>
            <TabsTrigger value="stores" className="gap-2"><MapPin className="w-4 h-4" /> Pontos de Venda</TabsTrigger>
          </TabsList>

          <TabsContent value="content">
            <ContentTab siteContents={siteContents} queryClient={queryClient} />
          </TabsContent>
          <TabsContent value="products">
            <ProductsTab products={products} queryClient={queryClient} />
          </TabsContent>
          <TabsContent value="stores">
            <StoresTab stores={stores} queryClient={queryClient} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function ContentTab({ siteContents, queryClient }) {
  const textContents = siteContents.filter(c => c.content_type === 'text');
  const imageContents = siteContents.filter(c => c.content_type === 'image' || c.content_type === 'video');
  const videoUrl = siteContents.find(c => c.section_key === 'video_url');
  const videoThumbnail = siteContents.find(c => c.section_key === 'video_thumbnail');

  const updateContent = async (id, value) => {
    await base44.entities.SiteContent.update(id, { value });
    queryClient.invalidateQueries({ queryKey: ['admin-content'] });
    toast.success('Conteúdo salvo');
  };

  const createVideoContent = async (key, name) => {
    const existing = siteContents.find(c => c.section_key === key);
    if (!existing) {
      await base44.entities.SiteContent.create({
        section_key: key,
        section_name: name,
        content_type: key === 'video_url' ? 'text' : 'image',
        value: key === 'video_url' ? 'https://youtu.be/eAZknIjJ5oI' : 'https://img.youtube.com/vi/eAZknIjJ5oI/maxresdefault.jpg'
      });
      queryClient.invalidateQueries({ queryKey: ['admin-content'] });
    }
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><Type className="w-5 h-5" /> Textos</CardTitle></CardHeader>
        <CardContent className="space-y-6">
          {textContents.map(c => (
            <ContentField key={c.id} content={c} onSave={updateContent} />
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><Image className="w-5 h-5" /> Vídeo Principal</CardTitle></CardHeader>
        <CardContent className="space-y-6">
          {!videoUrl && (
            <Button onClick={() => createVideoContent('video_url', 'URL do Vídeo')} variant="outline" size="sm">
              <Plus className="w-4 h-4 mr-2" /> Criar campo de URL do vídeo
            </Button>
          )}
          {videoUrl && <ContentField content={videoUrl} onSave={updateContent} />}
          
          {!videoThumbnail && (
            <Button onClick={() => createVideoContent('video_thumbnail', 'Capa do Vídeo')} variant="outline" size="sm">
              <Plus className="w-4 h-4 mr-2" /> Criar campo de capa do vídeo
            </Button>
          )}
          {videoThumbnail && <MediaField content={videoThumbnail} onSave={updateContent} />}
          
          <div className="text-xs text-gray-500 bg-gray-50 p-3 rounded-lg">
            <p className="font-semibold mb-1">💡 Dica:</p>
            <p>• Para YouTube: cole o link completo (ex: https://youtu.be/eAZknIjJ5oI)</p>
            <p>• Para outros vídeos: cole a URL direta do arquivo .mp4</p>
            <p>• Miniatura: faça upload de uma imagem ou cole a URL</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><Image className="w-5 h-5" /> Imagens e Mídia</CardTitle></CardHeader>
        <CardContent className="space-y-6">
          {imageContents.map(c => (
            <MediaField key={c.id} content={c} onSave={updateContent} />
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function ContentField({ content, onSave }) {
  const [value, setValue] = useState(content.value);
  const [changed, setChanged] = useState(false);

  useEffect(() => { setValue(content.value); setChanged(false); }, [content.value]);

  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium text-gray-700">{content.section_name || content.section_key}</Label>
      {value?.length > 100 ? (
        <Textarea value={value} onChange={e => { setValue(e.target.value); setChanged(true); }} rows={4} />
      ) : (
        <Input value={value} onChange={e => { setValue(e.target.value); setChanged(true); }} />
      )}
      {changed && (
        <Button size="sm" onClick={() => { onSave(content.id, value); setChanged(false); }}
          className="bg-[#1B5E3B] hover:bg-[#0F3A24]">
          <Save className="w-3 h-3 mr-1" /> Salvar
        </Button>
      )}
    </div>
  );
}

function MediaField({ content, onSave }) {
  const [value, setValue] = useState(content.value);
  const [changed, setChanged] = useState(false);

  useEffect(() => { setValue(content.value); setChanged(false); }, [content.value]);

  return (
    <div className="space-y-2">
      <FileUpload
        value={value}
        onChange={v => { setValue(v); setChanged(true); }}
        label={content.section_name || content.section_key}
      />
      {changed && (
        <Button size="sm" onClick={() => { onSave(content.id, value); setChanged(false); }}
          className="bg-[#1B5E3B] hover:bg-[#0F3A24]">
          <Save className="w-3 h-3 mr-1" /> Salvar
        </Button>
      )}
    </div>
  );
}

function ProductsTab({ products, queryClient }) {
  const [editingProduct, setEditingProduct] = useState(null);
  const [showDialog, setShowDialog] = useState(false);

  const saveProduct = async (data) => {
    if (editingProduct?.id) {
      await base44.entities.Product.update(editingProduct.id, data);
    } else {
      await base44.entities.Product.create(data);
    }
    queryClient.invalidateQueries({ queryKey: ['admin-products'] });
    setShowDialog(false);
    setEditingProduct(null);
    toast.success('Produto salvo');
  };

  const deleteProduct = async (id) => {
    if (!confirm('Tem certeza que deseja excluir este produto?')) return;
    await base44.entities.Product.delete(id);
    queryClient.invalidateQueries({ queryKey: ['admin-products'] });
    toast.success('Produto excluído');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900">Produtos ({products.length})</h2>
        <Button onClick={() => { setEditingProduct({}); setShowDialog(true); }}
          className="bg-[#1B5E3B] hover:bg-[#0F3A24]">
          <Plus className="w-4 h-4 mr-2" /> Novo Produto
        </Button>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.sort((a,b) => (a.order||0)-(b.order||0)).map(p => (
          <Card key={p.id}>
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <img src={p.image_url} alt={p.name} className="h-20 w-16 object-contain" />
                <div className="flex-1">
                  <p className="font-semibold text-sm">{p.name}</p>
                  <p className="text-xs text-gray-500">{p.tea_type} - {p.flavor}</p>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon"
                    onClick={() => { setEditingProduct(p); setShowDialog(true); }}>
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => deleteProduct(p.id)}>
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingProduct?.id ? 'Editar Produto' : 'Novo Produto'}</DialogTitle>
          </DialogHeader>
          {showDialog && <ProductForm product={editingProduct} onSave={saveProduct} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ProductForm({ product, onSave }) {
  const [data, setData] = useState(product || {});
  const set = (k, v) => setData({ ...data, [k]: v });

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div><Label>Nome</Label><Input value={data.name||''} onChange={e => set('name', e.target.value)} /></div>
        <div><Label>Tipo de Chá</Label><Input value={data.tea_type||''} onChange={e => set('tea_type', e.target.value)} /></div>
        <div><Label>Sabor</Label><Input value={data.flavor||''} onChange={e => set('flavor', e.target.value)} /></div>
        <div><Label>Ordem</Label><Input type="number" value={data.order||0} onChange={e => set('order', parseInt(e.target.value))} /></div>
        <div><Label>Cor (hex)</Label><Input value={data.color||''} onChange={e => set('color', e.target.value)} /></div>
      </div>
      <div><Label>Descrição</Label><Textarea value={data.description||''} onChange={e => set('description', e.target.value)} rows={3} /></div>
      <div><Label>Descrição Secundária</Label><Textarea value={data.description_secondary||''} onChange={e => set('description_secondary', e.target.value)} rows={3} /></div>
      <div><Label>Ingredientes</Label><Textarea value={data.ingredients||''} onChange={e => set('ingredients', e.target.value)} rows={3} /></div>
      <FileUpload value={data.image_url} onChange={v => set('image_url', v)} label="Imagem do Produto" />
      <FileUpload value={data.nutrition_image_url} onChange={v => set('nutrition_image_url', v)} label="Tabela Nutricional" />
      <Button onClick={() => onSave(data)} className="w-full bg-[#1B5E3B] hover:bg-[#0F3A24]">
        <Save className="w-4 h-4 mr-2" /> Salvar Produto
      </Button>
    </div>
  );
}

function StoresTab({ stores, queryClient }) {
  const [editingStore, setEditingStore] = useState(null);
  const [showDialog, setShowDialog] = useState(false);

  const saveStore = async (data) => {
    if (editingStore?.id) {
      await base44.entities.StoreLocation.update(editingStore.id, data);
    } else {
      await base44.entities.StoreLocation.create(data);
    }
    queryClient.invalidateQueries({ queryKey: ['admin-stores'] });
    setShowDialog(false);
    setEditingStore(null);
    toast.success('Ponto de venda salvo');
  };

  const deleteStore = async (id) => {
    if (!confirm('Tem certeza?')) return;
    await base44.entities.StoreLocation.delete(id);
    queryClient.invalidateQueries({ queryKey: ['admin-stores'] });
    toast.success('Ponto de venda excluído');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900">Pontos de Venda ({stores.length})</h2>
        <Button onClick={() => { setEditingStore({}); setShowDialog(true); }}
          className="bg-[#1B5E3B] hover:bg-[#0F3A24]">
          <Plus className="w-4 h-4 mr-2" /> Novo Ponto de Venda
        </Button>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {stores.map(s => (
          <Card key={s.id}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-sm">{s.store_name}</p>
                  <p className="text-xs text-gray-500">{s.city}/{s.state}</p>
                  {s.address && <p className="text-xs text-gray-400 mt-1">{s.address}</p>}
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon"
                    onClick={() => { setEditingStore(s); setShowDialog(true); }}>
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => deleteStore(s.id)}>
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingStore?.id ? 'Editar Ponto de Venda' : 'Novo Ponto de Venda'}</DialogTitle>
          </DialogHeader>
          {showDialog && <StoreForm store={editingStore} onSave={saveStore} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function StoreForm({ store, onSave }) {
  const [data, setData] = useState(store || {});
  const set = (k, v) => setData({ ...data, [k]: v });

  return (
    <div className="space-y-4">
      <div><Label>Nome do Estabelecimento</Label><Input value={data.store_name||''} onChange={e => set('store_name', e.target.value)} /></div>
      <div>
        <Label>Tipo</Label>
        <Select value={data.store_type||''} onValueChange={v => set('store_type', v)}>
          <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="supermercado">Supermercado</SelectItem>
            <SelectItem value="mercado">Mercado</SelectItem>
            <SelectItem value="loja_conveniencia">Loja de Conveniência</SelectItem>
            <SelectItem value="emporio">Empório</SelectItem>
            <SelectItem value="atacado">Atacado</SelectItem>
            <SelectItem value="outro">Outro</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div><Label>Cidade</Label><Input value={data.city||''} onChange={e => set('city', e.target.value)} /></div>
        <div><Label>Estado</Label><Input value={data.state||''} onChange={e => set('state', e.target.value)} placeholder="SP" /></div>
      </div>
      <div><Label>Endereço</Label><Input value={data.address||''} onChange={e => set('address', e.target.value)} /></div>
      <div className="grid grid-cols-2 gap-4">
        <div><Label>Telefone</Label><Input value={data.phone||''} onChange={e => set('phone', e.target.value)} /></div>
        <div><Label>Site</Label><Input value={data.website||''} onChange={e => set('website', e.target.value)} /></div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div><Label>Latitude</Label><Input type="number" step="any" value={data.latitude||''} onChange={e => set('latitude', parseFloat(e.target.value))} /></div>
        <div><Label>Longitude</Label><Input type="number" step="any" value={data.longitude||''} onChange={e => set('longitude', parseFloat(e.target.value))} /></div>
      </div>
      <Button onClick={() => onSave(data)} className="w-full bg-[#1B5E3B] hover:bg-[#0F3A24]">
        <Save className="w-4 h-4 mr-2" /> Salvar
      </Button>
    </div>
  );
}