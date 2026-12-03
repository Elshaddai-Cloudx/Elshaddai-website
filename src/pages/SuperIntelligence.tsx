import React, { useEffect, useRef } from 'react';
import './rag-mcp-page.css';
import ragMcpContent from './rag-mcp-content';

const SuperIntelligence: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const year = page.querySelector<HTMLElement>('#year');
    if (year) year.textContent = String(new Date().getFullYear());
  }, []);

  return (
    <div
      ref={pageRef}
      className="rag-mcp-page"
      dangerouslySetInnerHTML={{ __html: ragMcpContent.replace(/<header class="site-header">[\s\S]*?<\/header>\s*/, '') }}
    />
  );
};

export default SuperIntelligence;
