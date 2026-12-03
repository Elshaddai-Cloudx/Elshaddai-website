import React, { useEffect, useRef } from 'react';
import './si.css';

const pageMarkup = String.raw`
  <div class="blob-container">
    <div class="blob blob-1"></div>
    <div class="blob blob-2"></div>
    <div class="blob blob-3"></div>
    <div class="blob blob-4"></div>
  </div>
<!-- HERO -->
  <header class="hero">
    <h1 class="hero-headline reveal">Private AI<br>Infrastructure</h1>
    <p class="hero-sub reveal reveal-delay-1">
      Build grounded, private assistants with RAG, connect tools through MCP, run models locally, and deploy on single-board computers.
    </p>

    <div class="floating-cards reveal reveal-delay-2" id="floatingCards">
      <div class="float-card fc-1" data-tilt>
        RAG
        <span>Grounded answers</span>
      </div>
      <div class="float-card fc-2" data-tilt>
        MCP
        <span>Tool protocol</span>
      </div>
      <div class="float-card fc-3" data-tilt>
        Local LLMs
        <span>On your hardware</span>
      </div>
      <div class="float-card fc-4" data-tilt>
        SBCs
        <span>Edge ready</span>
      </div>
    </div>

    <div class="cta-row reveal reveal-delay-3">
      <a href="#rag" class="btn btn-primary magnetic">Explore the stack</a>
      <a href="#faq" class="btn btn-secondary magnetic">Common questions</a>
    </div>
  </header>

  <!-- RAG -->
  <section id="rag">
    <div class="section-label reveal">01 · Retrieval Augmented Generation</div>
    <h2 class="section-title reveal">RAG Pipeline</h2>
    <p class="section-desc reveal">
      You have documents containing Azure infrastructure configurations, PCI DSS security policies, client documentation, network architecture, and security audit reports. You want an AI assistant to answer questions from those documents.
    </p>

    <div class="pipeline reveal">
      <div class="pipeline-box pipeline-ingestion">
        <div class="pipeline-title">Data Ingestion Pipeline</div>
        <div class="step">
          <strong>Chunking</strong>
          <span>Splitting text</span>
        </div>
        <div class="step">
          <strong>Embedding Model</strong>
          <span>Convert chunks to vectors</span>
        </div>
        <div class="step">
          <strong>Indexing</strong>
          <span>Storing vectors in a Vector Database</span>
        </div>
      </div>

      <div class="vector-db">
        <div class="db-icon">🗄️</div>
        <div style="font-weight:700;font-size:0.95rem;">Vector Database</div>
      </div>

      <div class="pipeline-box pipeline-query">
        <div class="pipeline-title">Query Pipeline</div>
        <div class="step">
          <strong>Query Augmentation</strong>
          <span>Rewrite / expanding query</span>
        </div>
        <div class="step">
          <strong>Embedding Model</strong>
          <span>Convert the query</span>
        </div>
        <div class="step">
          <strong>Retrieval</strong>
          <span>Matching a query vector against Vector Database</span>
        </div>
        <div class="step">
          <strong>Reranking</strong>
          <span>Sort retrieved chunks</span>
        </div>
        <div class="step">
          <strong>Generation</strong>
          <span>LLM</span>
        </div>
      </div>
    </div>

    <div class="reveal">
      <p style="margin-bottom:1rem;color:rgba(255,255,255,0.8);">
        <strong>Process:</strong> Document ingestion → Chunking → Embedding → Vector database → Retrieval → LLM → Response grounded in your documents.
      </p>
      <p style="margin-bottom:1.5rem;color:rgba(255,255,255,0.7);">
        Example: An employee asks, “What are our PCI DSS backup retention requirements?” Instead of guessing, the LLM retrieves the relevant company policy and generates an answer based on it.
      </p>
    </div>

    <div class="tech-grid reveal">
      <div class="tech-item">
        <h4>LLM</h4>
        <p>Llama, Qwen, Mistral</p>
      </div>
      <div class="tech-item">
        <h4>Embeddings</h4>
        <p>BGE, Nomic, Sentence Transformers</p>
      </div>
      <div class="tech-item">
        <h4>Vector database</h4>
        <p>ChromaDB, Qdrant, FAISS</p>
      </div>
      <div class="tech-item">
        <h4>RAG framework</h4>
        <p>LangChain, LlamaIndex, LangGraph</p>
      </div>
      <div class="tech-item">
        <h4>Document processing</h4>
        <p>PyMuPDF, Unstructured</p>
      </div>
    </div>
  </section>

  <!-- MCP -->
  <section id="mcp">
    <div class="section-label reveal">02 · Model Context Protocol</div>
    <h2 class="section-title reveal">MCP Servers</h2>
    <p class="section-desc reveal">
      MCP is a standardized protocol that allows AI applications to communicate with external tools, services, and data sources. Think of MCP as a universal connector between an AI model and your applications.
    </p>

    <div class="mcp-flow reveal">
      <div class="mcp-node mcp-host">
        <div class="icon">🤖</div>
        <h3>MCP Host</h3>
        <p>e.g. VS Code, Cursor</p>
      </div>
      <div class="mcp-arrow">→</div>
      <div class="mcp-node mcp-client">
        <div class="icon">⚡</div>
        <h3>MCP Client</h3>
        <p>Protocol bridge</p>
      </div>
      <div class="mcp-arrow">→</div>
      <div class="mcp-node mcp-server">
        <div class="icon">🧩</div>
        <h3>MCP Server</h3>
        <p>Tools · Resources · Prompts · Instructions</p>
      </div>
    </div>

    <div class="mcp-resources reveal">
      <div class="resource-card">
        <div class="r-icon">🗄️</div>
        <strong>Database</strong>
      </div>
      <div class="resource-card">
        <div class="r-icon">📁</div>
        <strong>File System</strong>
      </div>
      <div class="resource-card">
        <div class="r-icon">📄</div>
        <strong>Documentation</strong>
      </div>
    </div>

    <div class="glass-card reveal" style="margin-top:2.5rem;">
      <p style="margin-bottom:0.75rem;font-weight:600;">Your LLM might need to:</p>
      <ul style="list-style:none;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:0.6rem;">
        <li>• Read files from your computer</li>
        <li>• Execute database queries</li>
        <li>• Retrieve information from GitHub</li>
        <li>• Check Azure resources</li>
        <li>• Execute Python scripts</li>
        <li>• Access internal APIs</li>
      </ul>
    </div>
  </section>

  <!-- Local LLMs -->
  <section id="local">
    <div class="section-label reveal">03 · Private AI Infrastructure</div>
    <h2 class="section-title reveal">Local LLMs</h2>
    <p class="section-desc reveal">
      A Local LLM is a language model that runs on hardware you control instead of sending every prompt to an external AI provider.
    </p>

    <div class="model-grid reveal">
      <div class="model-pill">Llama</div>
      <div class="model-pill">Qwen</div>
      <div class="model-pill">Mistral</div>
      <div class="model-pill">Gemma</div>
      <div class="model-pill">Phi</div>
    </div>

    <h3 class="reveal" style="font-size:1.3rem;margin-bottom:1rem;color:#fdba74;">Software required</h3>
    <table class="software-table reveal">
      <tr>
        <td>Ollama</td>
        <td>Runs and manages local LLMs</td>
      </tr>
      <tr>
        <td>llama.cpp</td>
        <td>Efficient CPU/GPU model inference</td>
      </tr>
      <tr>
        <td>Open WebUI</td>
        <td>Browser-based AI interface</td>
      </tr>
      <tr>
        <td>vLLM</td>
        <td>High-throughput model serving</td>
      </tr>
      <tr>
        <td>LangGraph</td>
        <td>Agent workflow orchestration</td>
      </tr>
    </table>

    <div class="code-block reveal">
      <span class="comment"># Install Ollama</span><br>
      <span class="cmd">curl -fsSL https://ollama.com/install.sh | sh</span><br><br>
      <span class="comment"># Download a lightweight model</span><br>
      <span class="cmd">ollama pull llama3.2:3b</span><br><br>
      <span class="comment"># Start chatting</span><br>
      <span class="cmd">ollama run llama3.2:3b</span><br><br>
      <span class="comment"># Default Ollama API</span><br>
      http://localhost:11434
    </div>
    <p class="reveal" style="margin-top:1rem;color:rgba(255,255,255,0.65);">
      Your Python, Node.js, or LangGraph application can communicate with this endpoint.
    </p>
  </section>

  <!-- SBCs -->
  <section id="sbc">
    <div class="section-label reveal">04 · Edge Hardware</div>
    <h2 class="section-title reveal">Single Board Computers</h2>
    <p class="section-desc reveal">
      An SBC is a complete computer built on a single circuit board. You can install Linux, Docker, Python, Ollama-compatible runtimes, and other AI software.
    </p>

    <div class="sbc-grid">
      <div class="sbc-card reveal" data-flip-card="true">
        <div class="sbc-inner">
          <div class="sbc-front">
            <span class="badge">Best starting point</span>
            <h3>Raspberry Pi 5</h3>
            <p style="color:rgba(255,255,255,0.7);font-size:0.95rem;">8 GB or 16 GB RAM options. ARM-based Linux environment.</p>
            <div class="flip-hint">Click to flip →</div>
          </div>
          <div class="sbc-back">
            <ul>
              <li>Can run small quantized LLMs</li>
              <li>Add AI HAT+ 2 for accelerated GenAI inference</li>
              <li>Good for learning, prototyping and edge AI</li>
              <li>Hailo-10H accelerator support with compatible runtime</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="sbc-card reveal reveal-delay-1" data-flip-card="true">
        <div class="sbc-inner">
          <div class="sbc-front">
            <span class="badge">AI acceleration</span>
            <h3>NVIDIA Jetson Orin Nano</h3>
            <p style="color:rgba(255,255,255,0.7);font-size:0.95rem;">NVIDIA GPU architecture. CUDA ecosystem.</p>
            <div class="flip-hint">Click to flip →</div>
          </div>
          <div class="sbc-back">
            <ul>
              <li>Suitable for computer vision and edge AI</li>
              <li>Useful for robotics and AI applications</li>
              <li>Strong GPU compute for larger models</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="sbc-card reveal reveal-delay-2" data-flip-card="true">
        <div class="sbc-inner">
          <div class="sbc-front">
            <span class="badge">Edge experiments</span>
            <h3>Orange Pi 5 Plus</h3>
            <p style="color:rgba(255,255,255,0.7);font-size:0.95rem;">RK3588 processor. ARM CPU and integrated NPU.</p>
            <div class="flip-hint">Click to flip →</div>
          </div>
          <div class="sbc-back">
            <ul>
              <li>Good for edge computing experiments</li>
              <li>Linux and Docker workloads</li>
              <li>Integrated NPU (runtime compatibility required)</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="sbc-card reveal reveal-delay-3" data-flip-card="true">
        <div class="sbc-inner">
          <div class="sbc-front">
            <span class="badge">Embedded AI</span>
            <h3>Radxa ROCK 5B</h3>
            <p style="color:rgba(255,255,255,0.7);font-size:0.95rem;">RK3588-based SBC. Multiple memory configurations.</p>
            <div class="flip-hint">Click to flip →</div>
          </div>
          <div class="sbc-back">
            <ul>
              <li>NVMe storage support</li>
              <li>Suitable for embedded AI experimentation</li>
              <li>Flexible memory options</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div class="arch-box reveal">
      <div class="arch-title">Open WebUI Architecture Running on Raspberry Pi</div>
      <div class="arch-flow">
        <div class="arch-item">
          <h4>Client Devices</h4>
          <p>Laptop · Tablet · Smartphone<br>HTTP / HTTPS</p>
        </div>
        <div class="arch-item">
          <h4>Open WebUI</h4>
          <p>Web Interface · User Management · Chat Management · Settings</p>
        </div>
        <div class="arch-item">
          <h4>Ollama</h4>
          <p>Model Manager · Inference Engine · REST API (Port 11434)</p>
        </div>
        <div class="arch-item">
          <h4>Language Models</h4>
          <p>TinyLlama · Phi-3 Mini · Gemma 2B · Qwen 2.5 1.5B · Other GGUF</p>
        </div>
      </div>
      <p style="text-align:center;margin-top:1.25rem;font-size:0.9rem;color:rgba(255,255,255,0.55);">
        Raspberry Pi hardware: CPU (ARM Cortex-A76) · RAM (e.g. 8GB LPDDR4) · Storage (SD Card / SSD) · Network (Wi-Fi / Ethernet) · Local network access
      </p>
    </div>

    <p class="reveal" style="margin-top:1.5rem;color:rgba(255,255,255,0.65);font-size:0.95rem;">
      Important: A board having an NPU does not automatically mean Ollama or every LLM can use it. You need a compatible inference runtime and model format. For example, Raspberry Pi 5 with AI HAT+ 2 uses a Hailo-10H accelerator and a Hailo-specific Ollama-compatible server to run supported GenAI models.
    </p>
  </section>

  <!-- FAQ -->
  <section id="faq">
    <div class="section-label reveal">FAQ</div>
    <h2 class="section-title reveal">Common questions</h2>

    <div class="stats-row reveal">
      <div class="stat-card">
        <div class="stat-num" data-target="500">0</div>
        <div class="stat-label">Documents in example</div>
      </div>
      <div class="stat-card">
        <div class="stat-num" data-target="7">0</div>
        <div class="stat-label">RAG process steps</div>
      </div>
      <div class="stat-card">
        <div class="stat-num" data-target="5">0</div>
        <div class="stat-label">Local model families</div>
      </div>
      <div class="stat-card">
        <div class="stat-num" data-target="4">0</div>
        <div class="stat-label">SBC options listed</div>
      </div>
    </div>

    <div class="faq-list">
      <div class="faq-item reveal">
        <button class="faq-q">
          What problem does RAG solve?
          <span class="faq-icon">+</span>
        </button>
        <div class="faq-a">
          <div class="faq-a-inner">
            RAG lets an assistant answer questions from your own documents (Azure configs, PCI DSS policies, client docs, network architecture, security audits) instead of relying only on the model’s training data. The process ingests documents, chunks them, embeds them, stores vectors, retrieves relevant chunks for a query, and passes them to the LLM for a grounded response.
          </div>
        </div>
      </div>

      <div class="faq-item reveal">
        <button class="faq-q">
          What is the Model Context Protocol?
          <span class="faq-icon">+</span>
        </button>
        <div class="faq-a">
          <div class="faq-a-inner">
            MCP is a standardized protocol that allows AI applications to communicate with external tools, services, and data sources. It acts as a universal connector between an AI model and your applications so the model can read files, query databases, access GitHub, check Azure resources, run scripts, or call internal APIs.
          </div>
        </div>
      </div>

      <div class="faq-item reveal">
        <button class="faq-q">
          Why run Local LLMs?
          <span class="faq-icon">+</span>
        </button>
        <div class="faq-a">
          <div class="faq-a-inner">
            A Local LLM runs on hardware you control instead of sending every prompt to an external AI provider. Examples include Llama, Qwen, Mistral, Gemma, and Phi. Software such as Ollama, llama.cpp, Open WebUI, vLLM, and LangGraph supports running and orchestrating these models privately.
          </div>
        </div>
      </div>

      <div class="faq-item reveal">
        <button class="faq-q">
          Which single-board computers are suitable?
          <span class="faq-icon">+</span>
        </button>
        <div class="faq-a">
          <div class="faq-a-inner">
            Raspberry Pi 5 (best starting point, 8/16 GB, optional AI HAT+ 2), NVIDIA Jetson Orin Nano (GPU + CUDA), Orange Pi 5 Plus (RK3588 + NPU), and Radxa ROCK 5B (RK3588, NVMe). Note that an NPU does not automatically work with every runtime or model format—compatible inference software is required.
          </div>
        </div>
      </div>

      <div class="faq-item reveal">
        <button class="faq-q">
          How does Open WebUI fit on a Raspberry Pi?
          <span class="faq-icon">+</span>
        </button>
        <div class="faq-a">
          <div class="faq-a-inner">
            Client devices connect over HTTP/HTTPS to Open WebUI (web interface, user/chat management, settings) running in Docker on the Pi. Open WebUI talks to Ollama (model manager, inference engine, REST API on port 11434), which loads and runs GGUF models such as TinyLlama, Phi-3 Mini, Gemma 2B, or Qwen 2.5 1.5B. Access is available from devices on the same local network.
          </div>
        </div>
      </div>
    </div>
  </section>
`;

const SiPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    root.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

    const counters = root.querySelectorAll<HTMLElement>('.stat-num');
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        const target = Number(element.dataset.target || 0);
        let current = 0;
        const step = Math.max(1, Math.floor(target / 40));
        const timer = window.setInterval(() => {
          current += step;
          if (current >= target) {
            element.textContent = String(target);
            window.clearInterval(timer);
          } else {
            element.textContent = String(current);
          }
        }, 30);
        counterObserver.unobserve(element);
      });
    }, { threshold: 0.5 });
    counters.forEach((element) => counterObserver.observe(element));

    const tiltContainer = root.querySelector<HTMLElement>('#floatingCards');
    const tiltCards = tiltContainer?.querySelectorAll<HTMLElement>('[data-tilt]');
    const handleTilt = (event: MouseEvent) => {
      if (!tiltContainer || !tiltCards) return;
      const rect = tiltContainer.getBoundingClientRect();
      const dx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2 || 1);
      const dy = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2 || 1);
      tiltCards.forEach((card, index) => {
        const depth = 12 + index * 4;
        card.style.transform = `rotateY(${dx * depth}deg) rotateX(${-dy * depth}deg) translateZ(20px)`;
      });
    };
    const resetTilt = () => tiltCards?.forEach((card) => { card.style.transform = ''; });
    tiltContainer?.addEventListener('mousemove', handleTilt);
    tiltContainer?.addEventListener('mouseleave', resetTilt);

    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const flipCard = target.closest<HTMLElement>('[data-flip-card]');
      if (flipCard) flipCard.classList.toggle('flipped');

      const question = target.closest<HTMLButtonElement>('.faq-q');
      if (!question) return;
      const item = question.parentElement;
      const answer = item?.querySelector<HTMLElement>('.faq-a');
      if (!item || !answer) return;
      const opening = !item.classList.contains('open');
      root.querySelectorAll<HTMLElement>('.faq-item.open').forEach((openItem) => {
        if (openItem !== item) {
          openItem.classList.remove('open');
          const openAnswer = openItem.querySelector<HTMLElement>('.faq-a');
          if (openAnswer) openAnswer.style.maxHeight = '';
        }
      });
      item.classList.toggle('open', opening);
      answer.style.maxHeight = opening ? `${answer.scrollHeight}px` : '';
    };
    root.addEventListener('click', handleClick);

    const magneticElements = root.querySelectorAll<HTMLElement>('.magnetic');
    const magneticHandlers = new Map<HTMLElement, { move: (event: MouseEvent) => void; leave: () => void }>();
    magneticElements.forEach((element) => {
      const move = (event: MouseEvent) => {
        const rect = element.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        element.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
      };
      const leave = () => { element.style.transform = ''; };
      magneticHandlers.set(element, { move, leave });
      element.addEventListener('mousemove', move);
      element.addEventListener('mouseleave', leave);
    });

    return () => {
      revealObserver.disconnect();
      counterObserver.disconnect();
      tiltContainer?.removeEventListener('mousemove', handleTilt);
      tiltContainer?.removeEventListener('mouseleave', resetTilt);
      root.removeEventListener('click', handleClick);
      magneticHandlers.forEach((handlers, element) => {
        element.removeEventListener('mousemove', handlers.move);
        element.removeEventListener('mouseleave', handlers.leave);
      });
    };
  }, []);

  return <div className="si-html-page" ref={pageRef} dangerouslySetInnerHTML={{ __html: pageMarkup }} />;
};

export default SiPage;
