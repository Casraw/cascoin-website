import{g as _}from"./ghost-client.CnqpsCk1.js";const c=document.getElementById("blog-app")?.dataset.locale||"en",b=c==="en"?"/blog":`/${c}/blog`,u=window.location.pathname.replace(/\/$/,"").split("/").filter(Boolean),m=u.indexOf("blog"),h=m>=0&&m<u.length-1?u.slice(m+1).join("/"):"";h?(document.getElementById("view-list").hidden=!0,document.getElementById("view-detail").hidden=!1,B(h)):$();async function $(){const e=document.getElementById("blog-grid"),a=document.getElementById("blog-loading"),i=document.getElementById("blog-empty"),l=document.getElementById("blog-error");try{const{url:n,key:d}=_,r=`${n}/ghost/api/content/posts/?key=${d}&limit=all&include=tags&fields=id,title,slug,excerpt,feature_image,published_at,reading_time`,o=await fetch(r);if(!o.ok)throw new Error(`API error: ${o.status}`);const t=(await o.json()).posts||[];if(a.hidden=!0,t.length===0){i.hidden=!1;return}e.innerHTML=t.map(s=>I(s)).join("")}catch(n){console.error("[Blog] Failed to load posts:",n),a.hidden=!0,l.hidden=!1}}async function B(e){const a=document.getElementById("detail-loading"),i=document.getElementById("detail-error"),l=document.getElementById("detail-article");try{const{url:n,key:d}=_,r=`${n}/ghost/api/content/posts/slug/${e}/?key=${d}&include=tags`,o=await fetch(r);if(!o.ok){a.hidden=!0,i.hidden=!1;return}const t=(await o.json()).posts?.[0];if(!t){a.hidden=!0,i.hidden=!1;return}document.title=`${t.title} - Cascoin Blog`;const s=document.querySelector('meta[name="description"]');s&&t.meta_description&&s.setAttribute("content",t.meta_description);const y=new Date(t.published_at).toLocaleDateString(c,{year:"numeric",month:"long",day:"numeric"});if(document.getElementById("post-meta").innerHTML=`
        <time datetime="${t.published_at}" class="post-date">${y}</time>
        ${t.reading_time?`<span class="post-reading-time">${t.reading_time} min read</span>`:""}
      `,document.getElementById("post-title").textContent=t.title,t.tags?.length&&(document.getElementById("post-tags").innerHTML=t.tags.map(g=>`<span class="post-tag">${g.name}</span>`).join("")),t.feature_image){const g=document.getElementById("post-feature-image"),p=document.getElementById("post-image");p.src=t.feature_image,p.alt=t.title,g.hidden=!1}document.getElementById("post-body").innerHTML=t.html||"",a.hidden=!0,l.hidden=!1}catch(n){console.error("[Blog] Failed to load post:",n),a.hidden=!0,i.hidden=!1}}function I(e){const a=new Date(e.published_at).toLocaleDateString(c,{year:"numeric",month:"long",day:"numeric"}),i=e.feature_image?`<div class="blog-card__image-wrapper"><img src="${e.feature_image}" alt="${e.title}" class="blog-card__image" loading="lazy" decoding="async" /></div>`:"",l=e.tags?.length?`<div class="blog-card__tags">${e.tags.slice(0,3).map(n=>`<span class="blog-card__tag">${n.name}</span>`).join("")}</div>`:"";return`
      <article class="blog-card">
        <a href="${b}/${e.slug}" class="blog-card__link" aria-label="Read: ${e.title}">
          ${i}
          <div class="blog-card__content">
            <div class="blog-card__meta">
              <time datetime="${e.published_at}" class="blog-card__date">${a}</time>
              ${e.reading_time?`<span class="blog-card__reading-time">${e.reading_time} min read</span>`:""}
            </div>
            <h3 class="blog-card__title">${e.title}</h3>
            ${e.excerpt?`<p class="blog-card__excerpt">${e.excerpt}</p>`:""}
            ${l}
          </div>
        </a>
      </article>
    `}
