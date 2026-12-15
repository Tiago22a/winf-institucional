// SEO WINF Select™: padrão central por cidade, sem inventar endereços físicos.
import {EDITORIAL} from './winf-city-editorial.mjs';
export const CITY_SEO={
  "santos": {
    "title": "Películas para Sacadas e Vidros em Santos SP | WINF Select™",
    "description": "Películas de controle solar e insulfilm residencial em Santos para sacadas, varandas e fachadas. Conheça as linhas WINF Select™ e consulte a central.",
    "socialTitle": "WINF Select™ Santos | Conforto, vidro e privacidade",
    "socialDesc": "Soluções arquitetônicas para sacadas, apartamentos e fachadas em Santos. Conheça a WINF Select™ e solicite orientação."
  },
  "praia-grande": {
    "title": "Insulfilm para sacadas em Praia Grande | WINF Select™",
    "description": "Películas para sacadas e apartamentos em Praia Grande: controle do calor, luminosidade e vista para o mar. Consulte a WINF Select™ e peça orçamento.",
    "socialTitle": "Insulfilm para sacadas em Praia Grande | WINF Select™",
    "socialDesc": "Películas para sacadas e apartamentos em Praia Grande: controle do calor, luminosidade e vista para o mar. Consulte a WINF Select™ e peça orçamento."
  },
  "guaruja": {
    "title": "Insulfilm residencial no Guarujá | WINF Select™",
    "description": "Insulfilm residencial e película de controle solar no Guarujá para sacadas, apartamentos e casas de praia. Consulte a WINF Select™ e peça orçamento.",
    "socialTitle": "Insulfilm residencial no Guarujá | WINF Select™",
    "socialDesc": "Insulfilm residencial e película de controle solar no Guarujá para sacadas, apartamentos e casas de praia. Consulte a WINF Select™ e peça orçamento."
  },
  "sorocaba": {
    "title": "Películas Residenciais e Controle Solar em Sorocaba SP | WINF Select™",
    "description": "Insulfilm residencial e películas de controle solar em Sorocaba para casas, apartamentos e escritórios. Compare as opções WINF Select™.",
    "socialTitle": "WINF Select™ Sorocaba | Películas para vidros",
    "socialDesc": "Conforto térmico, privacidade e controle solar em Sorocaba. Conheça as películas WINF Select™ e fale com a central regional."
  },
  "pilar-do-sul": {
    "title": "Película de controle solar em Pilar do Sul | Casas e chácaras",
    "description": "Películas para janelas, portas de vidro, casas e chácaras em Pilar do Sul. Controle solar, privacidade e luz natural com a WINF Select™. Consulte agenda.",
    "socialTitle": "Película de controle solar em Pilar do Sul | Casas e chácaras",
    "socialDesc": "Películas para janelas, portas de vidro, casas e chácaras em Pilar do Sul. Controle solar, privacidade e luz natural com a WINF Select™. Consulte agenda."
  },
  "cuiaba": {
    "title": "Insulfilm residencial em Cuiabá | Controle térmico WINF Select™",
    "description": "Películas térmicas para janelas, casas, apartamentos e fachadas em Cuiabá. Compare transparência e rejeição solar WINF Select™. Consulte disponibilidade.",
    "socialTitle": "Insulfilm residencial em Cuiabá | Controle térmico WINF Select™",
    "socialDesc": "Películas térmicas para janelas, casas, apartamentos e fachadas em Cuiabá. Compare transparência e rejeição solar WINF Select™. Consulte disponibilidade."
  },
  "campina-grande": {
    "title": "Película de Controle Solar em Campina Grande PB | WINF Select™",
    "description": "Películas para vidros e controle solar em Campina Grande. Conheça WINF Select™ e consulte a central; unidade local em pré-ativação.",
    "socialTitle": "WINF Select™ Campina Grande | Catálogo de películas",
    "socialDesc": "Conheça soluções WINF Select™ para vidros em Campina Grande. Atendimento e disponibilidade local sujeitos a confirmação."
  }
};
export function applyCitySeo(html,city){
  const text=CITY_SEO[city.origin];
  if(!text)throw new Error('Cidade sem texto SEO: '+city.origin);
  const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
  const uri='https://winf.com.br/'+city.slug+'/';
  const image='https://winf.com.br/images/og/winf-select-'+city.origin+'-1200x630.jpg';
  const imageAlt='Imagem ilustrativa de arquitetura premium com vidros amplos para a WINF Select™ em '+city.city+'/'+city.uf;
  const putMeta=(kind,key,value)=>{
     const rx=new RegExp('<meta\\s+'+kind+'="'+key.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'"\\s+content="[^"]*"\\s*\\/?>','g');
     const tag='<meta '+kind+'="'+key+'" content="'+esc(value)+'" />';
     if(rx.test(html))html=html.replace(rx,tag);
     else html=html.replace('</head>','  '+tag+'\n</head>');
  };
  html=html.replace(/<title>[\s\S]*?<\/title>/,'<title>'+esc(text.title)+'</title>');
  for(const [key,val] of Object.entries({
     description:text.description,'geo.region':'BR-'+city.uf,'geo.placename':city.city,
     'twitter:card':'summary_large_image','twitter:title':text.socialTitle,
     'twitter:description':text.socialDesc,'twitter:image':image,'twitter:image:alt':imageAlt
  }))putMeta('name',key,val);
  for(const [key,val] of Object.entries({
     'og:type':'website','og:locale':'pt_BR','og:site_name':'WINF Select™','og:title':text.socialTitle,
     'og:description':text.socialDesc,'og:url':uri,'og:image':image,
     'og:image:secure_url':image,'og:image:type':'image/jpeg','og:image:width':'1200','og:image:height':'630',
     'og:image:alt':imageAlt
  }))putMeta('property',key,val);
  // Dados geo legados eram duplicados; deixar somente uma cópia por página.
  for(const key of ['geo.region','geo.placename']){
    let first=true;
    html=html.replace(new RegExp('^\\s*<meta name="'+key.replace('.','\\.')+'" content="[^"]*"\\s*\\/?>\\s*\\n','gm'),m=>{
       if(first){first=false;return m}
       return '';
    });
  }
  const contact={ '@type':'ContactPoint',telephone:city.phone==='5515997909049'?'+55-15-99790-9049':'+55-13-98111-3001',
    contactType:'atendimento e orçamentos',availableLanguage:'pt-BR',areaServed:{'@type':'City',name:city.city},
    hoursAvailable:{'@type':'OpeningHoursSpecification',dayOfWeek:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],opens:'07:00',closes:'22:00'}
  };
  const citySchema={'@context':'https://schema.org','@graph':[
    {'@type':'Organization','@id':'https://winf.com.br/#organization',name:'WINF™',url:'https://winf.com.br/',logo:{'@type':'ImageObject',url:'https://winf.com.br/winf-logo.svg'},sameAs:['https://www.instagram.com/winf.ofc/']},
    {'@type':'Organization','@id':uri+'#organizacao',name:'WINF Select™ '+city.city,url:uri,parentOrganization:{'@id':'https://winf.com.br/#organization'},contactPoint:contact,
      ...(city.instagram?{sameAs:['https://www.instagram.com/'+city.instagram+'/']}:{} )},
    {'@type':'WebPage','@id':uri+'#webpage',url:uri,name:text.title,description:text.description,inLanguage:'pt-BR',
       isPartOf:{'@id':'https://winf.com.br/#website'},
       primaryImageOfPage:{'@type':'ImageObject',url:image,width:1200,height:630,caption:imageAlt}},
    {'@type':'Service','@id':uri+'#servico',name:'Películas arquitetônicas WINF Select™ — '+city.city,
      serviceType:'Orientação e aplicação de películas de controle solar, privacidade e proteção para vidros',
      description:text.description,
      provider:{'@id':uri+'#organizacao'},
      areaServed:{'@type':'City',name:city.city,containedInPlace:{'@type':'AdministrativeArea',name:city.uf}},
      mainEntityOfPage:{'@id':uri+'#webpage'}},
    {'@type':'BreadcrumbList','@id':uri+'#breadcrumb',itemListElement:[
      {'@type':'ListItem',position:1,name:'WINF™',item:'https://winf.com.br/'},
      {'@type':'ListItem',position:2,name:'WINF Select™',item:'https://winf.com.br/aerocore/winf-select/'},
      {'@type':'ListItem',position:3,name:city.city,item:uri}
    ]}
  ]};
  if(city.origin==='guaruja'){
    const graph=citySchema['@graph'];
    const page=graph.find(n=>n['@type']==='WebPage');
    const service=graph.find(n=>n['@type']==='Service');
    page.mainEntity={'@id':uri+'#servico'};
    page.breadcrumb={'@id':uri+'#breadcrumb'};
    page.about={'@id':uri+'#servico'};
    page.dateModified='2026-12-15';
    service.name='Insulfilm residencial e película de controle solar no Guarujá';
    service.serviceType='Especificação e instalação de películas arquitetônicas para sacadas, janelas, portas de vidro e fachadas, sob consulta';
    service.areaServed.containedInPlace.name='São Paulo';
    service.areaServed.containedInPlace.containedInPlace={'@type':'Country',name:'Brasil'};
    service.hasOfferCatalog={'@type':'OfferCatalog',name:'Soluções WINF Select para vidros',itemListElement:[
      'Película de controle solar para sacadas e varandas',
      'Película residencial para janelas e portas de vidro',
      'Película para privacidade e fachadas'
    ].map(name=>({'@type':'Offer',itemOffered:{'@type':'Service',name}}))};
    graph.push({'@type':'WebSite','@id':'https://winf.com.br/#website',url:'https://winf.com.br/',name:'WINF™',inLanguage:'pt-BR',publisher:{'@id':'https://winf.com.br/#organization'}});
    graph.push({'@type':'FAQPage','@id':uri+'#faq',isPartOf:{'@id':uri+'#webpage'},inLanguage:'pt-BR',mainEntity:EDITORIAL.guaruja.faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))});
  }
  const script='<script type="application/ld+json">'+JSON.stringify(citySchema)+'</script>';
  if(!/<script type="application\/ld\+json">[\s\S]*?<\/script>/.test(html))throw new Error('JSON-LD ausente '+city.city);
  html=html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/,script);
  return html;
}
