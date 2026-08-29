import { useState, useMemo } from 'react';
import projectsData from '../assets/projetos.json';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Projetos() {
  const [selectedTag, setSelectedTag] = useState<string>('Todos');

  const rawProjects = Array.isArray(projectsData) ? projectsData : [];

  const availableTags = useMemo(() => {
    const tags = new Set<string>();
    tags.add('Todos');
    rawProjects.forEach((proj: any) => {
      if (Array.isArray(proj.tags)) {
        proj.tags.forEach((t: string) => tags.add(t));
      }
    });
    return Array.from(tags);
  }, [rawProjects]);

  const filteredProjects = useMemo(() => {
    if (selectedTag === 'Todos') {
      return rawProjects;
    }
    return rawProjects.filter((proj: any) => 
      Array.isArray(proj.tags) && proj.tags.includes(selectedTag)
    );
  }, [selectedTag, rawProjects]);

  // Função para gerar preview dinâmico via URL ou imagem local
  const getProjectPreview = (project: any) => {
    if (project.links?.live) {
      return `https://s.wordpress.com/mshots/v1/${encodeURIComponent(project.links.live)}?w=600`;
    }
    return project.image;
  };

  return (
    <div className="home-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#0b0f19', color: '#f3f4f6' }}>
      <Header />

      <main style={{ flex: 1, padding: '48px 24px', maxWidth: '1280px', margin: '0 auto', width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span style={{ fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase', color: '#9ca3af', fontWeight: 600 }}>Nosso Portfólio</span>
          <h1 style={{ fontSize: '36px', margin: '8px 0', fontWeight: 800, letterSpacing: '-0.5px', color: '#ffffff' }}>TODOS OS PROJETOS</h1>
          <p style={{ color: '#6b7280', fontSize: '14px' }}>
            Total de projetos carregados: <strong style={{ color: '#9ca3af' }}>{rawProjects.length}</strong>
          </p>
        </div>

        {/* Filtros */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '48px' }}>
          {availableTags.map((tag) => {
            const isActive = selectedTag === tag;
            return (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                style={{
                  padding: '8px 18px',
                  borderRadius: '9999px',
                  border: isActive ? '1px solid #3b82f6' : '1px solid #1f2937',
                  background: isActive ? '#3b82f6' : '#111827',
                  color: isActive ? '#ffffff' : '#9ca3af',
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: isActive ? '600' : '400',
                  transition: 'all 0.2s ease'
                }}
              >
                {tag}
              </button>
            );
          })}
        </div>

        {/* Grid de Projetos */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
          {filteredProjects.map((project: any) => {
            const previewUrl = getProjectPreview(project);

            return (
              <div 
                key={project.id || project.title} 
                style={{ 
                  border: '1px solid #1f2937', 
                  borderRadius: '12px', 
                  overflow: 'hidden', 
                  background: '#111827',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                {/* Imagem / Thumbnail com Fallback */}
                <div style={{ height: '180px', width: '100%', position: 'relative', background: '#182234', overflow: 'hidden' }}>
                  <img 
                    src={previewUrl} 
                    alt={project.title}
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover', 
                      objectPosition: 'top',
                      display: 'block' 
                    }}
                    onError={(e) => {
                      // Se falhar o carregamento da imagem, esconde o <img> e revela o fallback textual
                      e.currentTarget.style.display = 'none';
                      const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                  
                  {/* Fallback caso o projeto não tenha demo live ou imagem falhe */}
                  <div 
                    style={{ 
                      display: 'none', 
                      position: 'absolute', 
                      inset: 0, 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      background: '#182234',
                      color: '#9ca3af',
                      fontWeight: 600,
                      fontSize: '14px'
                    }}
                  >
                    {project.title}
                  </div>
                </div>

                {/* Corpo do Card */}
                <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '14px' }}>
                    {project.tags?.map((tag: string) => (
                      <span 
                        key={tag} 
                        style={{ 
                          background: '#1e293b', 
                          color: '#93c5fd', 
                          border: '1px solid #334155',
                          padding: '3px 9px', 
                          borderRadius: '6px', 
                          fontSize: '11px',
                          fontWeight: 500
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 style={{ margin: '0 0 10px 0', fontSize: '18px', color: '#ffffff', fontWeight: 600 }}>{project.title}</h3>
                  <p style={{ fontSize: '13px', color: '#9ca3af', lineHeight: '1.5', flex: 1, margin: 0 }}>{project.description}</p>

                  {/* Links */}
                  <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid #1f2937', display: 'flex', gap: '16px', alignItems: 'center' }}>
                    {project.links?.live && (
                      <a 
                        href={project.links.live} 
                        target="_blank" 
                        rel="noreferrer" 
                        style={{ fontSize: '13px', fontWeight: 600, color: '#60a5fa', textDecoration: 'none' }}
                      >
                        Acessar Demo &rarr;
                      </a>
                    )}
                    {project.links?.github && (
                      <a 
                        href={project.links.github} 
                        target="_blank" 
                        rel="noreferrer" 
                        style={{ fontSize: '13px', color: '#9ca3af', textDecoration: 'none' }}
                      >
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredProjects.length === 0 && (
          <p style={{ textAlign: 'center', padding: '48px 0', color: '#6b7280' }}>
            Nenhum projeto encontrado para o filtro selecionado.
          </p>
        )}
      </main>

      <Footer />
    </div>
  );
}