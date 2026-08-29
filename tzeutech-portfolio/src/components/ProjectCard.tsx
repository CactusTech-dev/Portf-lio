interface ProjectCardProps {
  title: string;
  description: string;
  image?: string;
  tags?: string[];
  links?: {
    live?: string;
    github?: string;
  };
}

export default function ProjectCard({ 
  title, 
  description, 
  image, 
  tags = [], 
  links 
}: ProjectCardProps) {
  // Gera screenshot automática se houver link live, senão usa imagem local
  const previewUrl = links?.live 
    ? `https://s.wordpress.com/mshots/v1/${encodeURIComponent(links.live)}?w=600`
    : image;

  return (
    <div 
      className="project-card" 
      style={{ 
        background: '#0d131f', 
        border: '1px solid #1e293b', 
        borderRadius: '12px', 
        overflow: 'hidden', 
        display: 'flex', 
        flexDirection: 'column',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.25)',
        transition: 'transform 0.2s ease, border-color 0.2s ease'
      }}
    >
      {/* Topo / Thumbnail do Site */}
      <div style={{ height: '180px', width: '100%', position: 'relative', background: '#111827', overflow: 'hidden' }}>
        <img 
          src={previewUrl} 
          alt={title}
          style={{ 
            width: '100%', 
            height: '100%', 
            objectFit: 'cover', 
            objectPosition: 'top',
            display: 'block' 
          }}
          onError={(e) => {
            e.currentTarget.style.display = 'none';
            const fallback = e.currentTarget.nextElementSibling as HTMLElement;
            if (fallback) fallback.style.display = 'flex';
          }}
        />
        
        {/* Fallback caso a imagem não carregue */}
        <div 
          style={{ 
            display: 'none', 
            position: 'absolute', 
            inset: 0, 
            alignItems: 'center', 
            justifyContent: 'center',
            background: '#131b2e',
            color: '#94a3b8',
            fontWeight: 600,
            fontSize: '14px'
          }}
        >
          {title}
        </div>
      </div>

      {/* Conteúdo do Card */}
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        {/* Tags */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '14px' }}>
          {tags.map((tech, index) => (
            <span 
              key={`${tech}-${index}`} 
              style={{ 
                background: '#1e293b', 
                color: '#93c5fd', 
                border: '1px solid #334155',
                padding: '3px 8px', 
                borderRadius: '6px', 
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.5px',
                textTransform: 'uppercase'
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Título e Descrição */}
        <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', color: '#f8fafc', fontWeight: 700 }}>
          {title}
        </h3>
        <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: '1.5', flex: 1, margin: 0 }}>
          {description}
        </p>

        {/* Botões de Ação */}
        {links && (links.live || links.github) && (
          <div style={{ marginTop: '20px', paddingTop: '14px', borderTop: '1px solid #1e293b', display: 'flex', gap: '10px', alignItems: 'center' }}>
            {links.live && (
              <a 
                href={links.live} 
                target="_blank" 
                rel="noopener noreferrer" 
                style={{
                  flex: 1,
                  textAlign: 'center',
                  padding: '8px 12px',
                  background: '#2563eb',
                  color: '#ffffff',
                  borderRadius: '6px',
                  fontSize: '13px',
                  fontWeight: 600,
                  textDecoration: 'none',
                  transition: 'background 0.2s ease'
                }}
              >
                Acessar Demo &rarr;
              </a>
            )}
            {links.github && (
              <a 
                href={links.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                style={{
                  padding: '8px 14px',
                  background: '#1e293b',
                  color: '#cbd5e1',
                  border: '1px solid #334155',
                  borderRadius: '6px',
                  fontSize: '13px',
                  fontWeight: 500,
                  textDecoration: 'none'
                }}
              >
                GitHub
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}