import { createClientFromRequest } from 'npm:@base44/sdk@0.8.23';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();

    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const posts = await base44.entities.BlogPost.filter({ title: 'Por que feel good?' });
    
    if (posts.length === 0) {
      return Response.json({ error: 'Post not found' }, { status: 404 });
    }

    const post = posts[0];
    await base44.entities.BlogPost.update(post.id, {
      featured_image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/65ef219b0_img-01-limpa.png'
    });

    return Response.json({ success: true, postId: post.id });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});