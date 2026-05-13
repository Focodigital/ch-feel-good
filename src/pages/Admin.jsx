import React, { useState, useEffect } from 'react';
import ReactQuill from 'react-quill';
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
import { ArrowLeft, Save, Plus, Trash2, Pencil, Image, Type, MapPin, Package, Upload, FileText } from 'lucide-react';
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

const ADMIN_PASSWORD = 'feelgood123';

function PasswordGate({ onUnlock }) {
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input === ADMIN_PASSWORD) {
      onUnlock();
    } else {
      setError(true);
      setInput('');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white rounded-2xl shadow-lg p-10 w-full max-w-sm text-center">
        <img src="https://chafeelgood.com.br/wp-content/uploads/2025/01/Logo-Feel-Good.png" alt="Feel Good" className="h-12 mx-auto mb-6" />
        <h2 className="text-lg font-bold text-[#1B5E3B] mb-6">Acesso Administrativo</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="password"
            placeholder="Digite a senha"
            value={input}
            onChange={e => { setInput(e.target.value); setError(false); }}
            className={error ? 'border-red-400' : ''}
            autoFocus
          />
          {error && <p className="text-red-500 text-sm">Senha incorreta</p>}
          <Button type="submit" className="w-full bg-[#1B5E3B] hover:bg-[#0F3A24]">Entrar</Button>
        </form>
      </div>
    </div>
  );
}

export default function Admin() {
  const [loading, setLoading] = useState(true);
  const [unlocked, setUnlocked] = useState(false);
  const queryClient = useQueryClient();

  useEffect(() => {
    // Apenas verifica se está autenticado; a proteção real é a senha
    base44.auth.isAuthenticated().then(authed => {
      if (!authed) {
        base44.auth.redirectToLogin(window.location.href);
      } else {
        setLoading(false);
      }
    }).catch(() => {
      // Se falhar, mostra a tela de senha mesmo assim
      setLoading(false);
    });
  }, []);

  const { data: siteContents = [] } = useQuery({
    queryKey: ['admin-content'],
    queryFn: () => base44.entities.SiteContent.list(),
    enabled: unlocked,
  });

  const { data: products = [] } = useQuery({
    queryKey: ['admin-products'],
    queryFn: () => base44.entities.Product.list(),
    enabled: unlocked,
  });

  const { data: stores = [] } = useQuery({
    queryKey: ['admin-stores'],
    queryFn: () => base44.entities.StoreLocation.list(),
    enabled: unlocked,
  });

  const { data: blogPosts = [] } = useQuery({
    queryKey: ['admin-blog'],
    queryFn: () => base44.entities.BlogPost.list('-published_date'),
    enabled: unlocked,
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-3 border-[#1B5E3B]/30 border-t-[#1B5E3B] rounded-full animate-spin" />
      </div>
    );
  }

  if (!unlocked) {
    return <PasswordGate onUnlock={() => setUnlocked(true)} />;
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
            <TabsTrigger value="blog" className="gap-2"><FileText className="w-4 h-4" /> Blog</TabsTrigger>
            <TabsTrigger value="stores" className="gap-2"><MapPin className="w-4 h-4" /> Pontos de Venda</TabsTrigger>
            <TabsTrigger value="tracking" className="gap-2">📊 Integrações</TabsTrigger>
          </TabsList>

          <TabsContent value="content">
            <ContentTab siteContents={siteContents} queryClient={queryClient} />
          </TabsContent>
          <TabsContent value="products">
            <ProductsTab products={products} queryClient={queryClient} />
          </TabsContent>
          <TabsContent value="blog">
            <BlogTab blogPosts={blogPosts} queryClient={queryClient} />
          </TabsContent>
          <TabsContent value="stores">
            <StoresTab stores={stores} queryClient={queryClient} />
          </TabsContent>
          <TabsContent value="tracking">
            <TrackingTab siteContents={siteContents} queryClient={queryClient} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

const TIMELINE_KEYS = [
  { key: 'timeline_2007_text', label: '📅 Linha do Tempo – 2007' },
  { key: 'timeline_2012_text', label: '📅 Linha do Tempo – 2012-2014' },
  { key: 'timeline_2017_text', label: '📅 Linha do Tempo – 2017-2018' },
  { key: 'timeline_2022_text', label: '📅 Linha do Tempo – 2022' },
  { key: 'timeline_2023_text', label: '📅 Linha do Tempo – 2023' },
  { key: 'timeline_2026_text', label: '📅 Linha do Tempo – 2026' },
];

const TIMELINE2_KEYS = [
  { key: 'timeline2_2007_text', label: '📅 Nova Linha do Tempo – 2007' },
  { key: 'timeline2_2012_text', label: '📅 Nova Linha do Tempo – 2012-2014' },
  { key: 'timeline2_2017_text', label: '📅 Nova Linha do Tempo – 2017-2018' },
  { key: 'timeline2_2022_text', label: '📅 Nova Linha do Tempo – 2022' },
  { key: 'timeline2_2023_text', label: '📅 Nova Linha do Tempo – 2023' },
  { key: 'timeline2_2026_text', label: '📅 Nova Linha do Tempo – 2026' },
];

const TIMELINE_IMG_KEYS = [
  { titleKey: 'timeline_img_2007_title', textKey: 'timeline_img_2007_text', label: '🖼️ Seção Imagens – 2007' },
  { titleKey: 'timeline_img_2012_title', textKey: 'timeline_img_2012_text', label: '🖼️ Seção Imagens – 2012-2014' },
  { titleKey: 'timeline_img_2017_title', textKey: 'timeline_img_2017_text', label: '🖼️ Seção Imagens – 2017-2018' },
  { titleKey: 'timeline_img_2022_title', textKey: 'timeline_img_2022_text', label: '🖼️ Seção Imagens – 2022' },
  { titleKey: 'timeline_img_2023_title', textKey: 'timeline_img_2023_text', label: '🖼️ Seção Imagens – 2023' },
  { titleKey: 'timeline_img_2026_title', textKey: 'timeline_img_2026_text', label: '🖼️ Seção Imagens – 2026' },
];

function ContentTab({ siteContents, queryClient }) {
  const textContents = siteContents.filter(c => c.content_type === 'text');
  const imageContents = siteContents.filter(c => c.content_type === 'image' || c.content_type === 'video');
  const videoEmbed = siteContents.find(c => c.section_key === 'video_embed');

  const updateContent = async (id, value) => {
    await base44.entities.SiteContent.update(id, { value });
    queryClient.invalidateQueries({ queryKey: ['admin-content'] });
    toast.success('Conteúdo salvo');
  };

  const ensureTimelineField = async (key, label) => {
    const existing = siteContents.find(c => c.section_key === key);
    if (!existing) {
      await base44.entities.SiteContent.create({ section_key: key, section_name: label, content_type: 'text', value: '' });
      queryClient.invalidateQueries({ queryKey: ['admin-content'] });
    }
  };

  const createVideoEmbed = async () => {
    const existing = siteContents.find(c => c.section_key === 'video_embed');
    if (!existing) {
      await base44.entities.SiteContent.create({
        section_key: 'video_embed',
        section_name: 'Código Embed do Vídeo',
        content_type: 'text',
        value: '<iframe width="560" height="315" src="https://www.youtube.com/embed/eAZknIjJ5oI?si=SGg7Iqlta8p9oD3e" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
      });
      queryClient.invalidateQueries({ queryKey: ['admin-content'] });
    }
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><Type className="w-5 h-5" /> Textos</CardTitle></CardHeader>
        <CardContent className="space-y-6">
          {textContents.filter(c => c.section_key !== 'video_embed').map(c => (
            <ContentField key={c.id} content={c} onSave={updateContent} />
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><Image className="w-5 h-5" /> Vídeo Principal</CardTitle></CardHeader>
        <CardContent className="space-y-6">
          {!videoEmbed && (
            <Button onClick={createVideoEmbed} variant="outline" size="sm">
              <Plus className="w-4 h-4 mr-2" /> Criar campo de vídeo
            </Button>
          )}
          {videoEmbed && (
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">{videoEmbed.section_name}</Label>
              <Textarea 
                value={videoEmbed.value} 
                onChange={(e) => updateContent(videoEmbed.id, e.target.value)} 
                rows={4}
                placeholder="Cole o código iframe do YouTube aqui"
              />
              <div className="text-xs text-gray-500 bg-gray-50 p-3 rounded-lg">
                <p className="font-semibold mb-1">💡 Como obter o código:</p>
                <p>1. Vá ao vídeo no YouTube</p>
                <p>2. Clique em "Compartilhar" → "Incorporar"</p>
                <p>3. Copie todo o código &lt;iframe...&gt;&lt;/iframe&gt;</p>
                <p>4. Cole aqui e clique em Salvar</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2">📅 Linha do Tempo</CardTitle></CardHeader>
        <CardContent className="space-y-6">
          {TIMELINE_KEYS.map(({ key, label }) => {
            const found = siteContents.find(c => c.section_key === key);
            return found ? (
              <ContentField key={found.id} content={found} onSave={updateContent} />
            ) : (
              <div key={key} className="flex items-center gap-3">
                <span className="text-sm text-gray-500">{label}</span>
                <Button size="sm" variant="outline" onClick={() => ensureTimelineField(key, label)}>+ Criar campo</Button>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2">📅 Nova Linha do Tempo (v2)</CardTitle></CardHeader>
        <CardContent className="space-y-6">
          {TIMELINE2_KEYS.map(({ key, label }) => {
            const found = siteContents.find(c => c.section_key === key);
            return found ? (
              <ContentField key={found.id} content={found} onSave={updateContent} />
            ) : (
              <div key={key} className="flex items-center gap-3">
                <span className="text-sm text-gray-500">{label}</span>
                <Button size="sm" variant="outline" onClick={() => ensureTimelineField(key, label)}>+ Criar campo</Button>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2">🖼️ Seção de Imagens (com Fotos)</CardTitle></CardHeader>
        <CardContent className="space-y-6">
          {TIMELINE_IMG_KEYS.map(({ titleKey, textKey, label }) => {
            const foundTitle = siteContents.find(c => c.section_key === titleKey);
            const foundText = siteContents.find(c => c.section_key === textKey);
            return (
              <div key={titleKey} className="border rounded-lg p-4 space-y-3">
                <p className="text-sm font-semibold text-[#1B5E3B]">{label}</p>
                {foundTitle ? (
                  <ContentField content={foundTitle} onSave={updateContent} />
                ) : (
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-400">Título</span>
                    <Button size="sm" variant="outline" onClick={() => ensureTimelineField(titleKey, label + ' – Título')}>+ Criar campo</Button>
                  </div>
                )}
                {foundText ? (
                  <ContentField content={foundText} onSave={updateContent} />
                ) : (
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-400">Texto</span>
                    <Button size="sm" variant="outline" onClick={() => ensureTimelineField(textKey, label + ' – Texto')}>+ Criar campo</Button>
                  </div>
                )}
              </div>
            );
          })}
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

function BlogTab({ blogPosts, queryClient }) {
  const [editingPost, setEditingPost] = useState(null);
  const [showDialog, setShowDialog] = useState(false);
  const [updatingImage, setUpdatingImage] = useState(false);

  const savePost = async (data) => {
    if (editingPost?.id) {
      await base44.entities.BlogPost.update(editingPost.id, data);
    } else {
      await base44.entities.BlogPost.create(data);
    }
    queryClient.invalidateQueries({ queryKey: ['admin-blog'] });
    setShowDialog(false);
    setEditingPost(null);
    toast.success('Post salvo');
  };

  const deletePost = async (id) => {
    if (!confirm('Tem certeza que deseja excluir este post?')) return;
    await base44.entities.BlogPost.delete(id);
    queryClient.invalidateQueries({ queryKey: ['admin-blog'] });
    toast.success('Post excluído');
  };

  const updatePorQueFeelGoodImage = async () => {
    setUpdatingImage(true);
    try {
      await base44.functions.invoke('updateBlogPostImage', {});
      queryClient.invalidateQueries({ queryKey: ['admin-blog'] });
      toast.success('Imagem atualizada com sucesso!');
    } catch (error) {
      toast.error('Erro ao atualizar imagem: ' + error.message);
    } finally {
      setUpdatingImage(false);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900">Posts do Blog ({blogPosts.length})</h2>
        <div className="flex gap-2">
          <Button onClick={updatePorQueFeelGoodImage} disabled={updatingImage}
            className="bg-blue-600 hover:bg-blue-700">
            {updatingImage ? 'Atualizando...' : '🖼️ Atualizar capa Por que Feel Good?'}
          </Button>
          <Button onClick={() => { setEditingPost({}); setShowDialog(true); }}
            className="bg-[#1B5E3B] hover:bg-[#0F3A24]">
            <Plus className="w-4 h-4 mr-2" /> Novo Post
          </Button>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {blogPosts.map(p => (
          <Card key={p.id}>
            <CardContent className="p-4">
              <div className="flex gap-4">
                {p.featured_image && (
                  <img src={p.featured_image} alt={p.title} className="h-20 w-20 object-cover rounded" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm line-clamp-1">{p.title}</p>
                  <p className="text-xs text-gray-500 line-clamp-2">{p.excerpt}</p>
                  {p.category && <span className="inline-block mt-1 text-xs bg-[#1B5E3B]/10 text-[#1B5E3B] px-2 py-0.5 rounded">{p.category}</span>}
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon"
                    onClick={() => { setEditingPost(p); setShowDialog(true); }}>
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => deletePost(p.id)}>
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingPost?.id ? 'Editar Post' : 'Novo Post'}</DialogTitle>
          </DialogHeader>
          {showDialog && <BlogPostForm post={editingPost} onSave={savePost} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function BlogPostForm({ post, onSave }) {
  const [data, setData] = useState(post || {});
  const set = (k, v) => setData({ ...data, [k]: v });

  return (
    <div className="space-y-4">
      <div><Label>Título</Label><Input value={data.title||''} onChange={e => set('title', e.target.value)} /></div>
      <div><Label>Slug (URL amigável)</Label><Input value={data.slug||''} onChange={e => set('slug', e.target.value)} placeholder="ex: beneficios-cha-verde" /></div>
      <div><Label>Resumo</Label><Textarea value={data.excerpt||''} onChange={e => set('excerpt', e.target.value)} rows={2} /></div>
      <div>
        <Label>Conteúdo</Label>
        <div className="mt-1 border rounded-md overflow-hidden">
          <ReactQuill
            theme="snow"
            value={data.content || ''}
            onChange={v => set('content', v)}
            modules={{
              toolbar: [
                [{ header: [1, 2, 3, false] }],
                ['bold', 'italic', 'underline'],
                [{ list: 'ordered' }, { list: 'bullet' }],
                ['blockquote', 'link'],
                ['clean'],
              ],
            }}
            style={{ minHeight: '250px' }}
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label>Categoria</Label>
          <Select value={data.category||''} onValueChange={v => set('category', v)}>
            <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Benefícios">Benefícios</SelectItem>
              <SelectItem value="Receitas">Receitas</SelectItem>
              <SelectItem value="Saúde">Saúde</SelectItem>
              <SelectItem value="Curiosidades">Curiosidades</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div><Label>Data de Publicação</Label><Input type="date" value={data.published_date||''} onChange={e => set('published_date', e.target.value)} /></div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div><Label>Tempo de Leitura (min)</Label><Input type="number" value={data.reading_time||''} onChange={e => set('reading_time', parseInt(e.target.value))} /></div>
        <div className="flex items-center gap-2 pt-6">
          <input type="checkbox" checked={data.is_featured||false} onChange={e => set('is_featured', e.target.checked)} id="featured" />
          <Label htmlFor="featured">Post em destaque</Label>
        </div>
      </div>
      <FileUpload value={data.featured_image} onChange={v => set('featured_image', v)} label="Imagem de Destaque" />
      <Button onClick={() => onSave(data)} className="w-full bg-[#1B5E3B] hover:bg-[#0F3A24]">
        <Save className="w-4 h-4 mr-2" /> Salvar Post
      </Button>
    </div>
  );
}

const TRACKING_FIELDS = [
  {
    key: 'tracking_gtag_id',
    label: 'Google Analytics / Google Ads — ID (G-XXXXXXXX ou AW-XXXXXXXXXX)',
    placeholder: 'Ex: G-ABC123XYZ ou AW-123456789',
    help: 'Coloque o ID do Google Analytics 4 ou Google Ads. O script gtag.js será injetado automaticamente.',
  },
  {
    key: 'tracking_facebook_pixel_id',
    label: 'Facebook / Meta Pixel — ID',
    placeholder: 'Ex: 1234567890123456',
    help: 'Somente o número do Pixel. O código fbq será injetado automaticamente.',
  },
];

function TrackingTab({ siteContents, queryClient }) {
  const [values, setValues] = useState({});
  const [saved, setSaved] = useState({});

  useEffect(() => {
    const initial = {};
    TRACKING_FIELDS.forEach(f => {
      const found = siteContents.find(c => c.section_key === f.key);
      initial[f.key] = found?.value || '';
    });
    setValues(initial);
  }, [siteContents]);

  const handleSave = async (field) => {
    const existing = siteContents.find(c => c.section_key === field.key);
    if (existing) {
      await base44.entities.SiteContent.update(existing.id, { value: values[field.key] });
    } else {
      await base44.entities.SiteContent.create({
        section_key: field.key,
        section_name: field.label,
        content_type: 'text',
        value: values[field.key],
      });
    }
    queryClient.invalidateQueries({ queryKey: ['admin-content'] });
    setSaved(s => ({ ...s, [field.key]: true }));
    setTimeout(() => setSaved(s => ({ ...s, [field.key]: false })), 2000);
    toast.success('Salvo! Recarregue o site para ver o efeito.');
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
        <p className="font-semibold mb-1">💡 Como funciona</p>
        <p>Os scripts de rastreamento são injetados automaticamente no site com base nos IDs que você cadastrar aqui. Não é necessário editar código.</p>
      </div>

      {TRACKING_FIELDS.map(field => (
        <Card key={field.key}>
          <CardContent className="p-5 space-y-3">
            <Label className="text-sm font-semibold text-gray-800">{field.label}</Label>
            <Input
              value={values[field.key] || ''}
              onChange={e => setValues(v => ({ ...v, [field.key]: e.target.value }))}
              placeholder={field.placeholder}
            />
            <p className="text-xs text-gray-500">{field.help}</p>
            <Button
              size="sm"
              onClick={() => handleSave(field)}
              className="bg-[#1B5E3B] hover:bg-[#0F3A24]"
            >
              <Save className="w-3 h-3 mr-1" /> {saved[field.key] ? 'Salvo!' : 'Salvar'}
            </Button>
          </CardContent>
        </Card>
      ))}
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