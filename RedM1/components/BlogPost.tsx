
import React, { useState, useEffect } from 'react';
import { ArrowLeft, Calendar, User, Clock, ChevronDown, ChevronUp, ArrowRight, BookOpen, PenTool, BarChart, Shield, GraduationCap } from 'lucide-react';
import { BlogPost as BlogPostType } from '../types';
import { BLOG_POSTS } from '../constants';

interface BlogPostProps {
  post: BlogPostType;
  onBack: () => void;
  onOpenQuote: () => void;
  onNavigateToPost: (id: number) => void;
}

const BlogPost: React.FC<BlogPostProps> = ({ post, onBack, onOpenQuote, onNavigateToPost }) => {
  const [isTocOpen, setIsTocOpen] = useState(true);

  // SEO Optimization
  useEffect(() => {
    const originalTitle = document.title;
    document.title = `${post.title} | Rédaction Mémoire Express`;

    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    const originalDescription = metaDescription.getAttribute('content') || "";
    metaDescription.setAttribute('content', post.excerpt);

    const scriptId = 'blog-structured-data';
    let scriptTag = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (scriptTag) scriptTag.remove();
    
    scriptTag = document.createElement('script');
    scriptTag.id = scriptId;
    scriptTag.type = 'application/ld+json';
    
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": post.title,
      "image": [post.image],
      "datePublished": new Date().toISOString().split('T')[0],
      "author": { "@type": "Organization", "name": "L'équipe RME" },
      "publisher": { "@type": "Organization", "name": "Rédaction Mémoire Express", "logo": { "@type": "ImageObject", "url": "https://images.unsplash.com/photo-1456324504439-367cee13d6a6?auto=format&fit=crop&q=80&w=1200&h=600" } },
      "description": post.excerpt,
      "articleBody": post.content.replace(/<[^>]*>?/gm, ''),
      "mainEntityOfPage": { "@type": "WebPage", "@id": window.location.href }
    };

    scriptTag.text = JSON.stringify(structuredData);
    document.head.appendChild(scriptTag);

    return () => {
      document.title = originalTitle;
      if (metaDescription) metaDescription.setAttribute('content', originalDescription);
      const scriptToRemove = document.getElementById(scriptId);
      if (scriptToRemove) scriptToRemove.remove();
    };
  }, [post]);

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const handleContentClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.tagName === 'A' && target.hasAttribute('data-post-id')) {
      e.preventDefault();
      const postId = parseInt(target.getAttribute('data-post-id') || '0', 10);
      if (postId > 0) {
        onNavigateToPost(postId);
      }
    }
  };

  const getCtaIcon = () => {
    if (post.category.includes('Méthodologie')) return <PenTool className="w-6 h-6" />;
    if (post.category.includes('Données')) return <BarChart className="w-6 h-6" />;
    if (post.category.includes('Rédaction')) return <BookOpen className="w-6 h-6" />;
    if (post.category.includes('Conseils')) return <Shield className="w-6 h-6" />;
    return <GraduationCap className="w-6 h-6" />;
  };

  // Logic to find related posts
  const relatedPosts = BLOG_POSTS
    .filter(p => p.id !== post.id)
    .filter(p => p.category === post.category)
    .slice(0, 3);
  
  if (relatedPosts.length < 3) {
    const others = BLOG_POSTS.filter(p => p.id !== post.id && p.category !== post.category).slice(0, 3 - relatedPosts.length);
    relatedPosts.push(...others);
  }

  return (
    <article className="pt-32 pb-24 bg-white min-h-screen animate-fade-in-up font-sans selection:bg-primary-100 selection:text-primary-900">
      <div className="container mx-auto px-6 mb-8 lg:mb-12">
        <button 
          onClick={onBack}
          className="group flex items-center gap-3 text-slate-500 hover:text-primary-600 transition-all duration-300 font-medium text-sm"
        >
          <div className="w-8 h-8 rounded-full bg-slate-50 group-hover:bg-primary-50 flex items-center justify-center transition-colors border border-slate-100 group-hover:border-primary-100">
             <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          </div>
          <span>Retour</span>
        </button>
      </div>

      <div className="container mx-auto px-6 max-w-4xl">
        <header className="mb-12 text-center">
          <div className="flex items-center justify-center gap-4 text-sm text-slate-500 mb-6 flex-wrap font-medium">
            <span className="bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">{post.category}</span>
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {post.date}</span>
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {post.readTime}</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-display font-extrabold text-slate-900 mb-8 leading-tight tracking-tight">
            {post.title}
          </h1>
          <div className="flex items-center justify-center gap-4">
            <div className="relative">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md ring-2 ring-primary-50 bg-gray-100 flex items-center justify-center">
                 <User className="w-6 h-6 text-gray-400" />
              </div>
            </div>
            <div className="text-left">
              <p className="text-base font-bold text-slate-800">{post.author}</p>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Rédaction Mémoire Express</p>
            </div>
          </div>
        </header>

        <div className="w-full aspect-video md:aspect-[2/1] rounded-2xl mb-16 shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden relative group">
           <img 
             src={post.image} 
             alt={`Illustration pour l'article : ${post.title}`}
             className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
             loading="lazy"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          <div className="flex-1 min-w-0">
            {post.tableOfContents && post.tableOfContents.length > 0 && (
              <div className="bg-white rounded-xl p-6 border border-slate-200 mb-10 shadow-sm">
                <button 
                  onClick={() => setIsTocOpen(!isTocOpen)}
                  className="flex items-center justify-between w-full text-left group"
                >
                  <h3 className="font-bold text-lg text-slate-800 flex items-center gap-3 font-display">
                    <span className="w-1 h-6 bg-primary-600 rounded-full"></span>
                    Sommaire de l'article
                  </h3>
                  {isTocOpen ? (
                    <ChevronUp className="w-5 h-5 text-slate-400 group-hover:text-primary-600 transition-colors" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 group-hover:text-primary-600 transition-colors" />
                  )}
                </button>
                
                {isTocOpen && (
                  <nav className="mt-4 space-y-1 relative">
                    <div className="absolute left-[7px] top-2 bottom-2 w-px bg-slate-200"></div>
                    {post.tableOfContents.map((item, idx) => (
                      <button 
                        key={idx} 
                        onClick={() => scrollToHeading(item.id)} 
                        className={`relative block text-left w-full transition-all group ${
                          item.level === 2 
                            ? 'pl-6 text-sm text-slate-700 hover:text-primary-700 font-medium py-2' 
                            : 'pl-10 text-xs text-slate-500 hover:text-primary-600 py-1.5'
                        }`}
                      >
                        {item.level === 2 && (
                          <span className="absolute left-[5px] top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white border border-slate-300 group-hover:border-primary-500 transition-colors"></span>
                        )}
                        {item.title}
                      </button>
                    ))}
                  </nav>
                )}
              </div>
            )}

            <div 
              onClick={handleContentClick}
              className="prose prose-lg prose-slate max-w-none text-justify hyphens-none prose-p:leading-8 prose-li:text-slate-600 prose-headings:font-display prose-headings:font-bold prose-headings:text-slate-900 prose-headings:mt-12 prose-headings:mb-6 prose-a:text-primary-600 prose-a:font-semibold prose-a:no-underline hover:prose-a:underline hover:prose-a:text-primary-800 transition-colors"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <div className="mt-16 pt-8 border-t border-slate-100">
               <div className="bg-primary-700 rounded-2xl p-8 border border-primary-600 flex flex-col md:flex-row items-center justify-between gap-8 hover:shadow-xl transition-all shadow-lg shadow-primary-900/20">
                  <div className="flex items-start gap-5">
                     <div className="bg-white/10 p-4 rounded-xl shadow-inner text-white shrink-0 border border-white/20">
                        {getCtaIcon()}
                     </div>
                     <div>
                        {post.ctaTitle && <h4 className="font-bold text-white text-xl mb-2 hidden">{post.ctaTitle}</h4>}
                        <p className="text-white text-lg font-medium leading-relaxed max-w-lg">
                           {post.cta}
                        </p>
                     </div>
                  </div>
                  <button 
                     onClick={onOpenQuote}
                     className="whitespace-nowrap bg-white hover:bg-slate-100 text-primary-700 font-bold py-4 px-8 rounded-xl shadow-lg transition-all flex items-center gap-3 group text-base transform hover:-translate-y-1 shrink-0"
                  >
                     Contactez un expert
                     <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
               </div>
            </div>

            <div className="mt-20 border-t border-slate-100 pt-12">
              <h3 className="text-2xl font-bold font-display text-slate-900 mb-8">Articles similaires</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedPosts.map((relatedPost) => (
                  <div 
                    key={relatedPost.id} 
                    onClick={() => onNavigateToPost(relatedPost.id)}
                    className="group cursor-pointer bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition-all flex flex-col h-full"
                  >
                    <div className="h-40 relative overflow-hidden rounded-t-xl shrink-0">
                      <img 
                        src={relatedPost.image} 
                        alt={relatedPost.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                        loading="lazy" 
                      />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-2 mb-3 text-xs font-bold text-primary-600 uppercase tracking-wider">
                        <span className="bg-primary-50 px-2 py-1 rounded">{relatedPost.category}</span>
                        <span className="text-gray-400">•</span>
                        <span>{relatedPost.readTime}</span>
                      </div>
                      <h3 className="text-xl font-bold text-slate-800 mb-3 leading-tight group-hover:text-primary-600 transition-colors line-clamp-2">
                        {relatedPost.title}
                      </h3>
                      <button className="text-primary-600 font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all mt-auto">
                        Lire l'article <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default BlogPost;
