document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ==========================================================================
  // 0. AIRPORT SPLIT-FLAP TICKER LOGO ANIMATION
  // ==========================================================================
  const flaps = document.querySelectorAll('.brand-logo-ticker .flap');
  if (flaps.length > 0) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ. ';
    flaps.forEach((flap, index) => {
      const target = flap.getAttribute('data-target');
      if (prefersReducedMotion) {
        flap.textContent = target;
        return;
      }
      let count = 0;
      const maxTicks = 6 + index * 2; // Staggered click duration per flap

      function tick() {
        if (count < maxTicks) {
          flap.textContent = chars[Math.floor(Math.random() * chars.length)];
          count++;
          setTimeout(tick, 45); // Flap cycle speed
        } else {
          flap.textContent = target;
        }
      }
      setTimeout(tick, 100 + index * 30); // Staggered starting clicks
    });
  }
  // ==========================================================================
  // 1. REAL-TIME UTC CLOCK DISPLAY
  // ==========================================================================
  const clockElement = document.getElementById('telemetry-clock');
  
  function updateUTCClock() {
    const now = new Date();
    const hours = String(now.getUTCHours()).padStart(2, '0');
    const minutes = String(now.getUTCMinutes()).padStart(2, '0');
    const seconds = String(now.getUTCSeconds()).padStart(2, '0');
    clockElement.textContent = `${hours}:${minutes}:${seconds} UTC`;
  }
  
  // Initialize clock and update every second
  updateUTCClock();
  setInterval(updateUTCClock, 1000);

  // ==========================================================================
  // 2. METRIC TICK COUNT-UP ANIMATION
  // ==========================================================================
  const messagesMetric = document.getElementById('metric-messages');
  const tpsMetric = document.getElementById('metric-tps');
  
  function animateValue(element, start, end, duration, formatFn) {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const currentValue = Math.floor(progress * (end - start) + start);
      element.textContent = formatFn(currentValue);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }

  // Formatters
  const formatMessages = (value) => {
    if (value >= 1000000) {
      return (value / 1000000).toFixed(1) + 'M+';
    }
    return value.toLocaleString();
  };

  const formatTPS = (value) => {
    if (value >= 300) {
      return value + '+ TPS';
    }
    return value + ' TPS';
  };

  // Run animations slightly after load
  setTimeout(() => {
    if (prefersReducedMotion) {
      messagesMetric.textContent = formatMessages(3000000);
      tpsMetric.textContent = formatTPS(300);
    } else {
      animateValue(messagesMetric, 0, 3000000, 1600, formatMessages);
      animateValue(tpsMetric, 0, 300, 1200, formatTPS);
    }
  }, 300);


  // ==========================================================================
  // 3. REGIONAL FAILOVER SIMULATION ENGINE
  // ==========================================================================
  const failoverBtn = document.getElementById('btn-trigger-failover');
  const statusMsg = document.getElementById('failover-status-msg');
  const terminalLogs = document.querySelector('.terminal-logs');
  
  // Map Elements
  const regionEast = document.getElementById('region-east');
  const regionWest = document.getElementById('region-west');
  const statusEast = document.getElementById('status-east');
  const statusWest = document.getElementById('status-west');
  const pulseWest = document.getElementById('pulse-west');
  const flowLine = document.getElementById('flow-line');
  const telemetryCard = document.querySelector('.telemetry-card');
  const rtoMetric = document.getElementById('metric-rto');

  let simulationRunning = false;
  let simulationCompleted = false;

  // Pre-configured log timestamps and contents
  const failoverLogs = [
    { type: 'warn', text: 'Regional degradation detected in Primary Region. Gateway latency spikes > 450ms.' },
    { type: 'warn', text: 'Health checks failing on ECS clusters in Primary Region. Activating Regional Failover.' },
    { type: 'info', text: 'Securing transaction dual-write checkpoints. Validating standby DynamoDB stores.' },
    { type: 'info', text: 'Rerouting messaging consumer threads. Splitting Kafka stream replication indices.' },
    { type: 'info', text: 'Updating Route 53 DNS records and API Gateway endpoints to backup region.' },
    { type: 'success', text: 'Failover complete. All services successfully active in Standby Region.' }
  ];

  function addLogLine(tagType, text) {
    const now = new Date();
    const hr = String(now.getUTCHours()).padStart(2, '0');
    const min = String(now.getUTCMinutes()).padStart(2, '0');
    const sec = String(now.getUTCSeconds()).padStart(2, '0');
    const timestampStr = `[${hr}:${min}:${sec}]`;

    const logRow = document.createElement('div');
    logRow.className = 'log-line';
    
    let tagClass = 'tag-info';
    if (tagType === 'warn') tagClass = 'tag-warn';
    if (tagType === 'success') tagClass = 'tag-success';
    if (tagType === 'error') tagClass = 'tag-error';

    logRow.innerHTML = `<span class="log-timestamp">${timestampStr}</span> <span class="log-tag ${tagClass}">${tagType.toUpperCase()}</span> ${text}`;
    
    terminalLogs.appendChild(logRow);
    
    // Auto-scroll logs to bottom
    terminalLogs.scrollTop = terminalLogs.scrollHeight;
  }

  function runFailoverSequence() {
    simulationRunning = true;
    failoverBtn.disabled = true;
    failoverBtn.textContent = 'Executing Failover...';
    telemetryCard.classList.add('failover-active');
    
    // 1. Initial Failure Spikes
    statusMsg.textContent = 'Simulating traffic failures in primary AWS region...';
    addLogLine('warn', failoverLogs[0].text);
    
    // Animate flow line into error state
    flowLine.classList.add('failed-flow');
    
    setTimeout(() => {
      // 2. Health Failure
      addLogLine('warn', failoverLogs[1].text);
      regionEast.classList.remove('active');
      regionEast.classList.add('failed');
      statusEast.textContent = 'DEGRADED';
      
      // Update map text
      statusMsg.textContent = 'Degradation confirmed. Securing database dual-write sync states...';
    }, 2500);

    setTimeout(() => {
      // 3. Database Checkpoints
      addLogLine('info', failoverLogs[2].text);
      statusMsg.textContent = 'Re-routing messaging pipelines and consumer threads...';
      flowLine.classList.remove('failed-flow');
      flowLine.classList.add('re-routing');
    }, 5500);

    setTimeout(() => {
      // 4. Kafka Stream Splitting
      addLogLine('info', failoverLogs[3].text);
      statusMsg.textContent = 'Redirecting Route 53 public traffic entries...';
    }, 8500);

    setTimeout(() => {
      // 5. DNS and Endpoint migration
      addLogLine('info', failoverLogs[4].text);
      statusMsg.textContent = 'Activating standby backend infrastructure...';
    }, 11500);

    setTimeout(() => {
      // 6. Complete Success
      addLogLine('success', failoverLogs[5].text);
      
      // Transition West Node to Active
      pulseWest.classList.remove('invisible');
      regionWest.classList.remove('standby');
      regionWest.classList.add('active');
      statusWest.textContent = 'ACTIVE';
      
      // Show flow line to West
      flowLine.classList.remove('re-routing');
      
      // Change RTO display
      rtoMetric.textContent = 'Restored';
      rtoMetric.style.color = 'var(--status-green)';
      
      statusMsg.textContent = 'System completely restored. Active Region: Standby Region';
      
      failoverBtn.disabled = false;
      failoverBtn.textContent = 'Reset Telemetry';
      
      simulationRunning = false;
      simulationCompleted = true;
    }, 15000);
  }

  function resetFailover() {
    // Reset all DOM modifications
    regionEast.classList.remove('failed');
    regionEast.classList.add('active');
    statusEast.textContent = 'ACTIVE';

    regionWest.classList.remove('active');
    regionWest.classList.add('standby');
    statusWest.textContent = 'STANDBY';
    pulseWest.classList.add('invisible');

    flowLine.className.baseVal = 'flow-line-active';
    telemetryCard.classList.remove('failover-active');
    rtoMetric.textContent = 'Verified';
    rtoMetric.style.color = '';

    statusMsg.textContent = 'Click button to trigger failure and re-route traffic';
    
    // Clear custom simulated logs, leaving original 3 lines
    const logLines = Array.from(terminalLogs.children);
    for (let i = logLines.length - 1; i >= 3; i--) {
      terminalLogs.removeChild(logLines[i]);
    }
    
    addLogLine('info', 'System diagnostics reset. Active Region returned to Primary Region.');

    failoverBtn.textContent = 'Simulate Live Regional Failover';
    simulationCompleted = false;
  }

  failoverBtn.addEventListener('click', () => {
    if (simulationRunning) return;
    
    if (simulationCompleted) {
      resetFailover();
    } else {
      runFailoverSequence();
    }
  });

  // ==========================================================================
  // 4. CORE COMPETENCIES (SKILLS) CATEGORY FILTER
  // ==========================================================================
  const filterTabs = document.querySelectorAll('.filter-tab');
  const skillCards = document.querySelectorAll('.skill-card');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Toggle active states on tabs
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filterValue = tab.getAttribute('data-filter');

      // Filter grid
      skillCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'flex';
          // Fade-in animation helper
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });


  // ==========================================================================
  // 5. COPY-TO-CLIPBOARD ACTIONS FOR CONTACT BUTTONS
  // ==========================================================================
  const copyEmailBtn = document.getElementById('btn-copy-email');
  const emailStatus = document.getElementById('copy-email-status');

  function copyTextToClipboard(text, statusElement) {
    if (!navigator.clipboard) {
      // Fallback
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed'; // Avoid scrolling to bottom
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand('copy');
        showCopiedFeedback(statusElement);
      } catch (err) {
        console.error('Fallback: Oops, unable to copy', err);
      }
      document.body.removeChild(textArea);
      return;
    }

    navigator.clipboard.writeText(text).then(() => {
      showCopiedFeedback(statusElement);
    }, (err) => {
      console.error('Async: Could not copy text: ', err);
    });
  }

  function showCopiedFeedback(statusElement) {
    statusElement.textContent = 'Copied!';
    statusElement.style.background = 'var(--status-green)';
    statusElement.style.color = '#000';
    statusElement.style.borderColor = 'var(--status-green)';

    setTimeout(() => {
      statusElement.textContent = 'Copy';
      statusElement.style.background = '';
      statusElement.style.color = '';
      statusElement.style.borderColor = '';
    }, 2000);
  }

  copyEmailBtn.addEventListener('click', () => {
    const emailStr = copyEmailBtn.getAttribute('data-clipboard');
    copyTextToClipboard(emailStr, emailStatus);
  });

  // ==========================================================================
  // 6. INTERACTIVE GEOGRAPHY JOURNEY GLOBE (D3.JS TOPOLOGY ENGINE)
  // ==========================================================================
  const canvas = document.getElementById('globe-canvas');
  const detailsCard = document.getElementById('map-node-details');
  const detailsTag = document.getElementById('details-node-tag');
  const detailsTitle = document.getElementById('details-node-title');
  const detailsText = document.getElementById('details-node-text');
  const detailsMeta = document.getElementById('details-node-meta');

  if (canvas) {
    const ctx = canvas.getContext('2d');
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const r = 260; // Globe sphere radius - Zoomed in beautifully

    // Rotation states (in radians)
    // Starts centered on the USA (-1.6rad / -92deg longitude) and a 24deg earth tilt (0.42rad latitude)
    let rotation = { lambda: -1.6, phi: 0.42 }; 
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let autoSpinActive = !prefersReducedMotion;
    let autoSpinTimer = null;
    let activeNodeId = 'pnw';
    let targetRotation = null;
    const isTouchDevice = ('ontouchstart' in window || navigator.maxTouchPoints > 0);
    const hitRadius = isTouchDevice ? 24 : 11;

    // Coordinates of Resume Pins (Longitude, Latitude) with custom label offsets for spacing
    const pins = [
      { id: "pnw", name: "Pacific Northwest", lon: -122.0, lat: 44.5, label: "Origin", tag: "ORIGIN", meta: "<svg class='icon'><use href='#i-pin'/></svg> Roots", align: "right", dx: -8, dy: -2 },
      { id: "notredame", name: "Notre Dame", lon: -84.5, lat: 39.8, label: "Notre Dame", tag: "UNDERGRADUATE", meta: "<svg class='icon'><use href='#i-clover'/></svg> Economics & Systems Foundation", align: "left", dx: 8, dy: 10 },
      { id: "madrid", name: "Madrid", lon: -3.7, lat: 40.4, label: "Madrid", tag: "FULBRIGHT SCHOLAR", meta: "<svg class='icon'><use href='#i-spain'/></svg> Systems of Language & Empathy", align: "left", dx: 8, dy: -4 },
      { id: "chicago", name: "Chicago", lon: -88.0, lat: 42.8, label: "Chicago", tag: "FINANCIAL SYSTEMS", meta: "<svg class='icon'><use href='#i-building'/></svg> Systems of Financial Exchange", align: "right", dx: -8, dy: -8 },
      { id: "nyc", name: "New York", lon: -74.0, lat: 40.7, label: "New York", tag: "COMPUTER SCIENCE", meta: "<svg class='icon'><use href='#i-gradcap'/></svg> Systems of Digital Architecture", align: "left", dx: 8, dy: -4 },
      { id: "dallas", name: "Dallas", lon: -96.8, lat: 32.7, label: "Dallas", tag: "PLATFORM SCALE", meta: "<svg class='icon'><use href='#i-cloud'/></svg> Systems of Cloud Scale & Reliability", align: "right", dx: -8, dy: 6 }
    ];

    const nodeData = {
      pnw: {
        tag: "ORIGIN",
        title: "Pacific Northwest",
        text: "I grew up in Portland and Seattle, spending my time rowing on the water, enjoying the mountains, and taking road trips down to California.",
        meta: "<svg class='icon'><use href='#i-pin'/></svg> Roots"
      },
      notredame: {
        tag: "UNDERGRADUATE",
        title: "Notre Dame, Indiana",
        text: "Graduated Magna Cum Laude with a B.A. in International Economics from the University of Notre Dame. Studying international economic models taught me to see flow systems, transaction structures, and global dependencies—providing a rigorous analytical foundation that naturally carried over into computer science and platform engineering.",
        meta: "<svg class='icon'><use href='#i-clover'/></svg> Economics & Systems Foundation"
      },
      madrid: {
        tag: "FULBRIGHT SCHOLAR",
        title: "Madrid, Spain",
        text: "Fulbright Scholar teaching English and exploring Spain. Studying language taught me to understand how other people see things.",
        meta: "<svg class='icon'><use href='#i-spain'/></svg> Systems of Language & Empathy"
      },
      chicago: {
        tag: "FINANCIAL SYSTEMS",
        title: "Chicago, Illinois",
        text: "Senior Transfer Pricing Consultant at Ernst & Young (EY). Analyzed global financial systems, intercompany cash flows, and cross-border transactions for Fortune 500 entities. Here, I pioneered my first revenue-generating automation scripts, sparking a lifelong fascination with ordering complex transaction pipelines.",
        meta: "<svg class='icon'><use href='#i-building'/></svg> Systems of Financial Exchange"
      },
      nyc: {
        tag: "COMPUTER SCIENCE",
        title: "New York, NY",
        text: "M.S. in Computer Science at Columbia University and Contract Engineer. Transitioned from financial systems to digital cloud architecture. Built backend data ingestion pipelines, contributed to open-source environmental simulation tools at Columbia DESDR, and learned to translate raw data flows into intelligible systems.",
        meta: "<svg class='icon'><use href='#i-gradcap'/></svg> Systems of Digital Architecture"
      },
      dallas: {
        tag: "PLATFORM SCALE",
        title: "Dallas, Texas",
        text: "Senior Associate Software Engineer (Full-Stack Engineer II) at Capital One. Leading live production regional failover exercises, designing resilient cloud APIs, contributing Kafka batch publishing improvements, tuning PostgreSQL performance, and migrating services with zero-downtime DynamoDB dual-write strategies. Here, I build resilient platforms processing 3M+ messages monthly at 300+ TPS.",
        meta: "<svg class='icon'><use href='#i-cloud'/></svg> Systems of Cloud Scale & Reliability"
      }
    };

    function updateNodeDetails(nodeId) {
      const data = nodeData[nodeId];
      if (!data) return;

      // Smooth content update fade transition
      detailsCard.style.opacity = '0';
      detailsCard.style.transform = 'translateY(4px)';

      setTimeout(() => {
        detailsTag.textContent = data.tag;
        detailsTitle.textContent = data.title;
        detailsText.textContent = data.text;
        detailsMeta.innerHTML = data.meta;

        detailsCard.style.opacity = '1';
        detailsCard.style.transform = 'translateY(0)';
      }, 150);
    }

    function selectNode(nodeId) {
      activeNodeId = nodeId;
      updateNodeDetails(nodeId);

      // Highlight the corresponding chip
      const chips = document.querySelectorAll('.globe-chip');
      chips.forEach(chip => {
        if (chip.getAttribute('data-node-id') === nodeId) {
          chip.classList.add('active');
        } else {
          chip.classList.remove('active');
        }
      });

      // Target projection rotation
      const pin = pins.find(p => p.id === nodeId);
      if (pin) {
        const targetLambda = pin.lon * Math.PI / 180;
        const targetPhi = pin.lat * Math.PI / 180;

        // Find the shortest rotation delta to prevent multi-spin jitter
        let diff = (targetLambda - rotation.lambda) % (2 * Math.PI);
        if (diff < -Math.PI) diff += 2 * Math.PI;
        if (diff > Math.PI) diff -= 2 * Math.PI;

        targetRotation = {
          lambda: rotation.lambda + diff,
          phi: targetPhi
        };

        autoSpinActive = false;
        clearTimeout(autoSpinTimer);
        autoSpinTimer = setTimeout(() => {
          autoSpinActive = true;
        }, 8000);
      }
    }

    // Dynamic generation of navigation chips
    const chipsContainer = document.getElementById('globe-navigation-chips');
    if (chipsContainer) {
      chipsContainer.innerHTML = '';
      pins.forEach(p => {
        const chip = document.createElement('button');
        chip.className = `globe-chip ${p.id === activeNodeId ? 'active' : ''}`;
        chip.setAttribute('data-node-id', p.id);
        chip.textContent = p.label;
        chip.addEventListener('click', () => {
          selectNode(p.id);
        });
        chipsContainer.appendChild(chip);
      });
    }

    // World topology is bundled as a global (land-110m.js) instead of fetched,
    // so the globe also renders when the page is opened directly from the filesystem.
    Promise.resolve(window.WORLD_TOPO)
      .then(worldData => {
        const land = worldData ? topojson.feature(worldData, worldData.objects.land) : null;

        // D3 Orthographic projection linked to the canvas
        const projection = d3.geoOrthographic()
          .scale(r)
          .translate([cx, cy])
          .rotate([-rotation.lambda * 180 / Math.PI, -rotation.phi * 180 / Math.PI]);

        const path = d3.geoPath(projection, ctx);
        const graticule = d3.geoGraticule().step([30, 30]);

        // Helper to project coordinates returning 2D screen positions (x, y)
        const projectD3 = (lon, lat) => {
          const [x, y] = projection([lon, lat]);
          return { x, y };
        };

        // Draw connections, land, graticule, and pins
        function drawGlobe() {
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          // 1. Draw Globe Sphere Background
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff'; // Solid warm white/paper base
          ctx.fill();
          ctx.strokeStyle = '#dad4c5';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Clip paths to the globe boundaries
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.clip();

          // 2. Draw Graticules (sketched longitude and latitude lines)
          ctx.strokeStyle = 'rgba(218, 212, 197, 0.45)';
          ctx.lineWidth = 1.0;
          ctx.beginPath();
          path(graticule());
          ctx.stroke();

          // 3. Draw Stylized Continent Boundaries (warm ink sage/seafoam)
          if (land) {
            ctx.strokeStyle = '#76949f';
            ctx.lineWidth = 1.25;
            ctx.lineJoin = 'round';
            ctx.beginPath();
            path(land);
            ctx.stroke();
          }

          ctx.restore();

          // 4. Draw Connecting Arcs
          drawConnections();

          // 5. Draw Resume Pins
          drawPins();
        }

        // Connect pins using curved dashed arcs
        function drawConnections() {
          const conn = (p1, p2) => {
            ctx.beginPath();
            ctx.setLineDash([3, 4]);
            ctx.strokeStyle = 'rgba(26, 77, 112, 0.4)';
            ctx.lineWidth = 1.5;
            
            let first = true;
            for (let i = 0; i <= 20; i++) {
              const t = i / 20;
              const lon = p1.lon + (p2.lon - p1.lon) * t;
              const lat = p1.lat + (p2.lat - p1.lat) * t;
              
              // Standard arch height to simulate aerial flow
              const arch = Math.sin(t * Math.PI) * 8;
              const { x, y } = projectD3(lon, lat + arch);

              // Basic front hemisphere rendering check
              const dx = x - cx;
              const dy = y - cy;
              const isFront = Math.sqrt(dx*dx + dy*dy) < r;

              if (isFront) {
                if (first) {
                  ctx.moveTo(x, y);
                  first = false;
                } else {
                  ctx.lineTo(x, y);
                }
              } else {
                first = true;
              }
            }
            ctx.stroke();
            ctx.setLineDash([]);
          };

          const pinMap = {};
          pins.forEach(p => pinMap[p.id] = p);

          conn(pinMap.pnw, pinMap.notredame);
          conn(pinMap.notredame, pinMap.madrid);
          conn(pinMap.madrid, pinMap.chicago);
          conn(pinMap.chicago, pinMap.nyc);
          conn(pinMap.chicago, pinMap.dallas);
        }

        // Draw pin nodes on the front face of the globe
        function drawPins() {
          pins.forEach(p => {
            const { x, y } = projectD3(p.lon, p.lat);
            
            // Check if pin is visible on the front face of the projection
            const dx = x - cx;
            const dy = y - cy;
            const distance = Math.sqrt(dx * dx + dy * dy);

            // Using standard projection visibility logic for orthographic view
            // In orthographic projection, the back hemisphere is clipped or folded back;
            // D3 projection will output coordinates outside the radius if it's on the back face
            // but a simpler, cleaner way is checking if D3 rotated coordinates are facing front:
            const rotatedCoords = projection.rotate();
            const rLon = -rotatedCoords[0] * Math.PI / 180;
            const rLat = -rotatedCoords[1] * Math.PI / 180;
            const pLon = p.lon * Math.PI / 180;
            const pLat = p.lat * Math.PI / 180;
            
            const cosDot = Math.sin(pLat) * Math.sin(rLat) + 
                          Math.cos(pLat) * Math.cos(rLat) * Math.cos(pLon - rLon);

            if (cosDot > 0 && distance < r) {
              const isActive = p.id === activeNodeId;

              // Shadow rings
              ctx.beginPath();
              ctx.arc(x, y, isActive ? 12 : 8, 0, Math.PI * 2);
              ctx.fillStyle = isActive ? 'rgba(32, 64, 96, 0.08)' : 'rgba(143, 174, 180, 0.15)';
              ctx.fill();

              // Border ring
              ctx.beginPath();
              ctx.arc(x, y, isActive ? 8 : 5, 0, Math.PI * 2);
              ctx.strokeStyle = isActive ? '#204060' : '#8faeb4';
              ctx.lineWidth = isActive ? 2.5 : 1.5;
              ctx.fillStyle = '#ffffff';
              ctx.fill();
              ctx.stroke();

              // Pin core dot
              ctx.beginPath();
              ctx.arc(x, y, isActive ? 4 : 2.5, 0, Math.PI * 2);
              ctx.fillStyle = isActive ? '#204060' : '#8faeb4';
              ctx.fill();

              // Text Label
              ctx.font = isActive ? 'bold 11px Georgia' : '10px Georgia';
              ctx.fillStyle = isActive ? '#25292c' : '#555b60';
              ctx.textAlign = p.align || 'center';
              ctx.fillText(p.label, x + (p.dx || 0), y + (p.dy || -14));
            }
          });
        }

        // Interaction Handlers (drag to rotate)
        canvas.addEventListener('mousedown', (e) => {
          isDragging = true;
          autoSpinActive = false;
          previousMousePosition = { x: e.clientX, y: e.clientY };
        });

        window.addEventListener('mouseup', () => {
          isDragging = false;
          clearTimeout(autoSpinTimer);
          autoSpinTimer = setTimeout(() => {
            autoSpinActive = true;
          }, 4000);
        });

        canvas.addEventListener('mousemove', (e) => {
          const rect = canvas.getBoundingClientRect();
          // Canvas is CSS-scaled below 650px wide; map pointer coords into
          // canvas coordinate space so pin hover/click detection stays accurate.
          const scaleX = canvas.width / rect.width;
          const scaleY = canvas.height / rect.height;
          const mouseX = (e.clientX - rect.left) * scaleX;
          const mouseY = (e.clientY - rect.top) * scaleY;

          if (isDragging) {
            const deltaX = e.clientX - previousMousePosition.x;
            const deltaY = e.clientY - previousMousePosition.y;

            // Rotation in radians
            rotation.lambda += deltaX * 0.005;
            rotation.phi += deltaY * 0.005;

            // Prevent flipping upside down
            rotation.phi = Math.max(-Math.PI / 2.2, Math.min(Math.PI / 2.2, rotation.phi));

            // Sync with projection rotation
            projection.rotate([-rotation.lambda * 180 / Math.PI, -rotation.phi * 180 / Math.PI]);

            previousMousePosition = { x: e.clientX, y: e.clientY };
            drawGlobe();
          } else {
            // Hover cursor change if hovering over front-face pins
            let isHoveringNode = false;
            pins.forEach(p => {
              const { x, y } = projectD3(p.lon, p.lat);
              const dx = x - cx;
              const dy = y - cy;
              const distance = Math.sqrt(dx * dx + dy * dy);

              const rotatedCoords = projection.rotate();
              const rLon = -rotatedCoords[0] * Math.PI / 180;
              const rLat = -rotatedCoords[1] * Math.PI / 180;
              const pLon = p.lon * Math.PI / 180;
              const pLat = p.lat * Math.PI / 180;
              
              const cosDot = Math.sin(pLat) * Math.sin(rLat) + 
                            Math.cos(pLat) * Math.cos(rLat) * Math.cos(pLon - rLon);

              if (cosDot > 0 && distance < r) {
                const hx = mouseX - x;
                const hy = mouseY - y;
                if (Math.sqrt(hx * hx + hy * hy) < hitRadius) {
                  isHoveringNode = true;
                }
              }
            });
            canvas.style.cursor = isHoveringNode ? 'pointer' : 'grab';
          }
        });

        canvas.addEventListener('click', (e) => {
          const rect = canvas.getBoundingClientRect();
          const scaleX = canvas.width / rect.width;
          const scaleY = canvas.height / rect.height;
          const mouseX = (e.clientX - rect.left) * scaleX;
          const mouseY = (e.clientY - rect.top) * scaleY;

          let clickedPin = null;
          pins.forEach(p => {
            const { x, y } = projectD3(p.lon, p.lat);
            const dx = x - cx;
            const dy = y - cy;
            const distance = Math.sqrt(dx * dx + dy * dy);

            const rotatedCoords = projection.rotate();
            const rLon = -rotatedCoords[0] * Math.PI / 180;
            const rLat = -rotatedCoords[1] * Math.PI / 180;
            const pLon = p.lon * Math.PI / 180;
            const pLat = p.lat * Math.PI / 180;
            
            const cosDot = Math.sin(pLat) * Math.sin(rLat) + 
                          Math.cos(pLat) * Math.cos(rLat) * Math.cos(pLon - rLon);

            if (cosDot > 0 && distance < r) {
              const hx = mouseX - x;
              const hy = mouseY - y;
              if (Math.sqrt(hx * hx + hy * hy) < hitRadius) {
                clickedPin = p;
              }
            }
          });

          if (clickedPin) {
            selectNode(clickedPin.id);
            drawGlobe();
          }
        });

        // Touch Interaction Support for mobile (no scroll lock)
        canvas.addEventListener('touchstart', (e) => {
          if (e.touches.length !== 1) return;
          
          isDragging = true;
          autoSpinActive = false;
          targetRotation = null; // stop any active auto centering
          
          const touch = e.touches[0];
          previousMousePosition = { x: touch.clientX, y: touch.clientY };
          
          // Tap pin detection on touch start
          const rect = canvas.getBoundingClientRect();
          const scaleX = canvas.width / rect.width;
          const scaleY = canvas.height / rect.height;
          const touchX = (touch.clientX - rect.left) * scaleX;
          const touchY = (touch.clientY - rect.top) * scaleY;
          
          let tappedPin = null;
          pins.forEach(p => {
            const { x, y } = projectD3(p.lon, p.lat);
            const dx = x - cx;
            const dy = y - cy;
            const distance = Math.sqrt(dx * dx + dy * dy);

            const rotatedCoords = projection.rotate();
            const rLon = -rotatedCoords[0] * Math.PI / 180;
            const rLat = -rotatedCoords[1] * Math.PI / 180;
            const pLon = p.lon * Math.PI / 180;
            const pLat = p.lat * Math.PI / 180;
            
            const cosDot = Math.sin(pLat) * Math.sin(rLat) + 
                          Math.cos(pLat) * Math.cos(rLat) * Math.cos(pLon - rLon);

            if (cosDot > 0 && distance < r) {
              const hx = touchX - x;
              const hy = touchY - y;
              if (Math.sqrt(hx * hx + hy * hy) < hitRadius) {
                tappedPin = p;
              }
            }
          });
          
          if (tappedPin) {
            selectNode(tappedPin.id);
            drawGlobe();
          }
        }, { passive: true });

        canvas.addEventListener('touchmove', (e) => {
          if (!isDragging || e.touches.length !== 1) return;
          
          const touch = e.touches[0];
          const deltaX = touch.clientX - previousMousePosition.x;
          const deltaY = touch.clientY - previousMousePosition.y;

          // Rotation in radians
          rotation.lambda += deltaX * 0.004;
          rotation.phi += deltaY * 0.004;

          // Prevent flipping upside down
          rotation.phi = Math.max(-Math.PI / 2.2, Math.min(Math.PI / 2.2, rotation.phi));

          // Sync with projection rotation
          projection.rotate([-rotation.lambda * 180 / Math.PI, -rotation.phi * 180 / Math.PI]);

          previousMousePosition = { x: touch.clientX, y: touch.clientY };
          drawGlobe();
        }, { passive: true });

        canvas.addEventListener('touchend', () => {
          isDragging = false;
          clearTimeout(autoSpinTimer);
          autoSpinTimer = setTimeout(() => {
            autoSpinActive = true;
          }, 4000);
        });

        // Slow, calm spin animation loop with lerped centering transitions
        function animate() {
          if (targetRotation) {
            const speed = 0.08;
            rotation.lambda += (targetRotation.lambda - rotation.lambda) * speed;
            rotation.phi += (targetRotation.phi - rotation.phi) * speed;

            // Snap when very close
            if (Math.abs(targetRotation.lambda - rotation.lambda) < 0.001 &&
                Math.abs(targetRotation.phi - rotation.phi) < 0.001) {
              rotation.lambda = targetRotation.lambda;
              rotation.phi = targetRotation.phi;
              targetRotation = null;
            }

            projection.rotate([-rotation.lambda * 180 / Math.PI, -rotation.phi * 180 / Math.PI]);
            drawGlobe();
          } else if (autoSpinActive) {
            rotation.lambda += 0.0015;
            projection.rotate([-rotation.lambda * 180 / Math.PI, -rotation.phi * 180 / Math.PI]);
            drawGlobe();
          }
          requestAnimationFrame(animate);
        }

        // Perform initial draw
        drawGlobe();
        animate();
      })
      .catch(err => {
        console.error('Failed to load world geometry map topology:', err);
      });
  }

  // ==========================================================================
  // 7. BEYOND THE TERMINAL (TACTILE SHUFFLE DECK)
  // ==========================================================================
  const deckContainer = document.getElementById('interests-deck');
  const shuffleBtn = document.getElementById('btn-shuffle-deck');

  if (deckContainer) {
    let isShuffling = false;

    // Helper function to re-index all cards visually
    function updateDeckVisuals() {
      const cards = Array.from(deckContainer.children);
      const total = cards.length;
      
      cards.forEach((card, i) => {
        // Set proper z-index based on index in DOM
        card.style.zIndex = i;
        
        // Slightly dim background cards for depth perception
        if (i === total - 1) {
          card.style.opacity = '1';
          card.style.pointerEvents = 'auto';
        } else {
          card.style.opacity = `${0.45 + (i / total) * 0.5}`;
          card.style.pointerEvents = 'none';
        }
      });
    }

    function shuffle() {
      if (isShuffling) return;
      isShuffling = true;

      const cards = Array.from(deckContainer.children);
      if (cards.length <= 1) {
        isShuffling = false;
        return;
      }

      // The top card is the last child in the DOM
      const topCard = cards[cards.length - 1];

      // Play swipe animation
      topCard.classList.add('swiped-out');

      setTimeout(() => {
        // Remove swiped animation class
        topCard.classList.remove('swiped-out');
        
        // Move the top card to the bottom of the DOM (first child)
        deckContainer.insertBefore(topCard, deckContainer.firstChild);
        
        // Reset styles and stack positions
        updateDeckVisuals();
        
        isShuffling = false;
      }, 400); // Matches CSS transition duration
    }

    // Trigger shuffle on clicking the container or the button
    deckContainer.addEventListener('click', shuffle);
    if (shuffleBtn) {
      shuffleBtn.addEventListener('click', shuffle);
    }

    // Run initial visual indexing
    updateDeckVisuals();
  }

  // ==========================================================================
  // 8. PROJECT BLOG & ENGINEERING NOTES (TAGS, IMAGES & MODAL READER)
  // ==========================================================================
  const blogGrid = document.getElementById('blog-posts-grid');
  const blogFilterBar = document.getElementById('blog-tag-filters');
  const blogResultsMeta = document.getElementById('blog-results-meta');
  const blogModal = document.getElementById('blog-modal');
  const blogModalBackdrop = document.getElementById('blog-modal-backdrop');
  const blogModalClose = document.getElementById('blog-modal-close');
  const blogModalMeta = document.getElementById('blog-modal-meta');
  const blogModalTags = document.getElementById('blog-modal-tags');
  const blogModalTitle = document.getElementById('blog-modal-title');
  const blogModalSummary = document.getElementById('blog-modal-summary');
  const blogModalCover = document.getElementById('blog-modal-cover');
  const blogModalCoverImg = document.getElementById('blog-modal-cover-img');
  const blogModalCoverCaption = document.getElementById('blog-modal-cover-caption');
  const blogModalBody = document.getElementById('blog-modal-body');
  const blogModalNav = document.getElementById('blog-modal-nav');

  const blogLightbox = document.getElementById('blog-lightbox');
  const blogLightboxBackdrop = document.getElementById('blog-lightbox-backdrop');
  const blogLightboxClose = document.getElementById('blog-lightbox-close');
  const blogLightboxImg = document.getElementById('blog-lightbox-img');
  const blogLightboxCaption = document.getElementById('blog-lightbox-caption');

  if (blogGrid && blogFilterBar && blogModal) {
    const rawPosts = Array.isArray(window.BLOG_POSTS) ? window.BLOG_POSTS : [];
    const posts = [...rawPosts].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    let activeTag = 'all';
    let activeSlug = null;
    let lastFocusedEl = null;

    const escapeHtml = (str) =>
      String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

    const isSafeUrl = (url) => {
      const trimmed = String(url || '').trim();
      if (!trimmed) return false;
      if (trimmed.startsWith('#') || trimmed.startsWith('/')) return true;
      if (/^(https?:)?\/\//i.test(trimmed)) return true;
      return !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed);
    };

    const formatInlineText = (rawText) => {
      let html = escapeHtml(rawText || '');
      html = html.replace(/`([^`]+)`/g, '<code class="blog-inline-code">$1</code>');
      html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
        if (!isSafeUrl(url)) return label;
        const external = /^https?:\/\//i.test(url);
        const relAttr = external ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<a class="blog-inline-link" href="${escapeHtml(url)}"${relAttr}>${label}</a>`;
      });
      return html;
    };

    const formatPostDate = (dateStr) => {
      if (!dateStr) return '';
      const parts = dateStr.split('-').map(Number);
      if (parts.length !== 3 || parts.some(Number.isNaN)) return dateStr;
      const dateObj = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
      return dateObj.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC'
      });
    };

    const getTagCounts = () => {
      const counts = new Map();
      posts.forEach((post) => {
        (post.tags || []).forEach((tag) => {
          counts.set(tag, (counts.get(tag) || 0) + 1);
        });
      });
      return Array.from(counts.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    };

    const getFilteredPosts = () => {
      if (activeTag === 'all') return posts;
      return posts.filter((post) => (post.tags || []).includes(activeTag));
    };

    const setActiveTag = (tag) => {
      activeTag = activeTag === tag && tag !== 'all' ? 'all' : tag;
      renderTagFilters();
      renderPostGrid();
    };

    const renderTagFilters = () => {
      const tagCounts = getTagCounts();
      blogFilterBar.innerHTML = '';

      const createFilterButton = (label, value, count) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `blog-tag-filter${activeTag === value ? ' active' : ''}`;
        btn.setAttribute('aria-pressed', activeTag === value ? 'true' : 'false');
        btn.innerHTML = `<span>${escapeHtml(label)}</span><span class="blog-tag-count">${count}</span>`;
        btn.addEventListener('click', () => setActiveTag(value));
        return btn;
      };

      blogFilterBar.appendChild(createFilterButton('All Posts', 'all', posts.length));
      tagCounts.forEach(([tag, count]) => {
        blogFilterBar.appendChild(createFilterButton(tag, tag, count));
      });
    };

    const renderPostGrid = () => {
      const filtered = getFilteredPosts();
      blogGrid.innerHTML = '';

      if (blogResultsMeta) {
        blogResultsMeta.textContent =
          activeTag === 'all'
            ? `${filtered.length} ${filtered.length === 1 ? 'post' : 'posts'}`
            : `${filtered.length} ${filtered.length === 1 ? 'post' : 'posts'} tagged "${activeTag}"`;
      }

      if (filtered.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'blog-empty-state';
        empty.innerHTML = `<p>No posts found for this tag yet.</p>`;
        blogGrid.appendChild(empty);
        return;
      }

      filtered.forEach((post) => {
        const card = document.createElement('article');
        card.className = 'blog-card';
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Read post: ${post.title}`);

        if (post.coverImage) {
          const media = document.createElement('div');
          media.className = 'blog-card-media';
          const img = document.createElement('img');
          img.src = post.coverImage;
          img.alt = post.coverAlt || post.title;
          img.loading = 'lazy';
          media.appendChild(img);
          card.appendChild(media);
        }

        const body = document.createElement('div');
        body.className = 'blog-card-body';

        const meta = document.createElement('div');
        meta.className = 'blog-card-meta';
        const dateLabel = formatPostDate(post.date);
        meta.textContent = [dateLabel, post.readTime].filter(Boolean).join(' · ');
        body.appendChild(meta);

        const title = document.createElement('h3');
        title.className = 'blog-card-title';
        title.textContent = post.title;
        body.appendChild(title);

        if (post.summary) {
          const summary = document.createElement('p');
          summary.className = 'blog-card-summary';
          summary.textContent = post.summary;
          body.appendChild(summary);
        }

        if (Array.isArray(post.tags) && post.tags.length > 0) {
          const tagsWrap = document.createElement('div');
          tagsWrap.className = 'blog-card-tags';
          post.tags.forEach((tag) => {
            const tagBtn = document.createElement('button');
            tagBtn.type = 'button';
            tagBtn.className = `blog-tag-pill${activeTag === tag ? ' active' : ''}`;
            tagBtn.textContent = `#${tag}`;
            tagBtn.setAttribute('aria-label', `Filter posts by ${tag}`);
            tagBtn.addEventListener('click', (e) => {
              e.stopPropagation();
              setActiveTag(tag);
            });
            tagsWrap.appendChild(tagBtn);
          });
          body.appendChild(tagsWrap);
        }

        const action = document.createElement('span');
        action.className = 'blog-card-action';
        action.innerHTML = 'Read Article <span class="action-arrow" aria-hidden="true">→</span>';
        body.appendChild(action);

        card.appendChild(body);
        card.addEventListener('click', () => openPostModal(post.slug));
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openPostModal(post.slug);
          }
        });

        blogGrid.appendChild(card);
      });
    };

    const openLightbox = (src, alt, caption) => {
      if (!blogLightbox || !blogLightboxImg) return;
      blogLightboxImg.src = src;
      blogLightboxImg.alt = alt || '';
      if (blogLightboxCaption) {
        if (caption) {
          blogLightboxCaption.textContent = caption;
          blogLightboxCaption.hidden = false;
        } else {
          blogLightboxCaption.textContent = '';
          blogLightboxCaption.hidden = true;
        }
      }
      blogLightbox.hidden = false;
      if (blogLightboxClose) blogLightboxClose.focus();
    };

    const closeLightbox = () => {
      if (!blogLightbox) return;
      blogLightbox.hidden = true;
      if (blogLightboxImg) blogLightboxImg.src = '';
    };

    const renderBlock = (block) => {
      if (!block || !block.type) return null;

      switch (block.type) {
        case 'heading': {
          const h3 = document.createElement('h3');
          h3.className = 'blog-body-heading';
          h3.textContent = block.text || '';
          return h3;
        }
        case 'paragraph': {
          const p = document.createElement('p');
          p.className = 'blog-body-paragraph';
          p.innerHTML = formatInlineText(block.text || '');
          return p;
        }
        case 'image': {
          const fig = document.createElement('figure');
          fig.className = 'blog-figure';
          const img = document.createElement('img');
          img.src = block.src;
          img.alt = block.alt || '';
          img.loading = 'lazy';
          img.addEventListener('click', () => openLightbox(block.src, block.alt, block.caption));
          fig.appendChild(img);
          if (block.caption) {
            const cap = document.createElement('figcaption');
            cap.textContent = block.caption;
            fig.appendChild(cap);
          }
          return fig;
        }
        case 'list': {
          const listEl = document.createElement(block.ordered ? 'ol' : 'ul');
          listEl.className = `blog-body-list${block.ordered ? ' ordered' : ''}`;
          (block.items || []).forEach((item) => {
            const li = document.createElement('li');
            li.innerHTML = formatInlineText(item);
            listEl.appendChild(li);
          });
          return listEl;
        }
        case 'code': {
          const wrap = document.createElement('div');
          wrap.className = 'blog-code-block';

          const header = document.createElement('div');
          header.className = 'blog-code-header';
          const label = document.createElement('span');
          label.textContent = block.filename || block.language || 'code';
          header.appendChild(label);

          const copyBtn = document.createElement('button');
          copyBtn.type = 'button';
          copyBtn.className = 'blog-code-copy';
          copyBtn.textContent = 'Copy';
          copyBtn.addEventListener('click', () => {
            if (navigator.clipboard) {
              navigator.clipboard.writeText(block.code || '').then(() => {
                copyBtn.textContent = 'Copied!';
                setTimeout(() => {
                  copyBtn.textContent = 'Copy';
                }, 1800);
              });
            }
          });
          header.appendChild(copyBtn);
          wrap.appendChild(header);

          const pre = document.createElement('pre');
          const code = document.createElement('code');
          code.textContent = block.code || '';
          pre.appendChild(code);
          wrap.appendChild(pre);
          return wrap;
        }
        case 'callout': {
          const box = document.createElement('aside');
          box.className = 'blog-callout';
          if (block.title) {
            const title = document.createElement('div');
            title.className = 'blog-callout-title';
            title.textContent = block.title;
            box.appendChild(title);
          }
          const body = document.createElement('p');
          body.innerHTML = formatInlineText(block.text || '');
          box.appendChild(body);
          return box;
        }
        case 'quote': {
          const quote = document.createElement('blockquote');
          quote.className = 'blog-quote';
          quote.innerHTML = `<p>${formatInlineText(block.text || '')}</p>`;
          if (block.attribution) {
            const footer = document.createElement('footer');
            footer.textContent = `— ${block.attribution}`;
            quote.appendChild(footer);
          }
          return quote;
        }
        default:
          return null;
      }
    };

    const openPostModal = (slug, updateHash = true) => {
      const postIndex = posts.findIndex((p) => p.slug === slug);
      if (postIndex === -1) return;

      const post = posts[postIndex];
      activeSlug = slug;
      lastFocusedEl = document.activeElement;

      blogModalMeta.textContent = [formatPostDate(post.date), post.readTime].filter(Boolean).join(' · ');
      blogModalTitle.textContent = post.title;
      blogModalSummary.textContent = post.summary || '';
      blogModalSummary.hidden = !post.summary;

      blogModalTags.innerHTML = '';
      (post.tags || []).forEach((tag) => {
        const tagBtn = document.createElement('button');
        tagBtn.type = 'button';
        tagBtn.className = 'blog-tag-pill';
        tagBtn.textContent = `#${tag}`;
        tagBtn.addEventListener('click', () => {
          closePostModal();
          activeTag = tag;
          renderTagFilters();
          renderPostGrid();
        });
        blogModalTags.appendChild(tagBtn);
      });

      if (post.coverImage) {
        blogModalCoverImg.src = post.coverImage;
        blogModalCoverImg.alt = post.coverAlt || post.title;
        blogModalCoverImg.onclick = () => openLightbox(post.coverImage, post.coverAlt || post.title, post.coverCaption);
        if (post.coverCaption) {
          blogModalCoverCaption.textContent = post.coverCaption;
          blogModalCoverCaption.hidden = false;
        } else {
          blogModalCoverCaption.textContent = '';
          blogModalCoverCaption.hidden = true;
        }
        blogModalCover.hidden = false;
      } else {
        blogModalCover.hidden = true;
        blogModalCoverImg.src = '';
      }

      blogModalBody.innerHTML = '';
      (post.blocks || []).forEach((block) => {
        const node = renderBlock(block);
        if (node) blogModalBody.appendChild(node);
      });

      blogModalNav.innerHTML = '';
      const newerPost = postIndex > 0 ? posts[postIndex - 1] : null;
      const olderPost = postIndex < posts.length - 1 ? posts[postIndex + 1] : null;

      if (newerPost) {
        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'blog-modal-nav-btn prev';
        prevBtn.innerHTML = `<span class="blog-modal-nav-dir">← Newer</span><span class="blog-modal-nav-title">${escapeHtml(newerPost.title)}</span>`;
        prevBtn.addEventListener('click', () => openPostModal(newerPost.slug));
        blogModalNav.appendChild(prevBtn);
      }
      if (olderPost) {
        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'blog-modal-nav-btn next';
        nextBtn.innerHTML = `<span class="blog-modal-nav-dir">Older →</span><span class="blog-modal-nav-title">${escapeHtml(olderPost.title)}</span>`;
        nextBtn.addEventListener('click', () => openPostModal(olderPost.slug));
        blogModalNav.appendChild(nextBtn);
      }
      blogModalNav.hidden = !newerPost && !olderPost;

      blogModal.hidden = false;
      blogModal.scrollTop = 0;
      document.body.style.overflow = 'hidden';

      if (updateHash && window.history && window.history.replaceState) {
        window.history.replaceState(null, '', `#blog=${encodeURIComponent(post.slug)}`);
      }
      if (blogModalClose) blogModalClose.focus();
    };

    const closePostModal = () => {
      if (blogModal.hidden) return;
      closeLightbox();
      blogModal.hidden = true;
      activeSlug = null;
      document.body.style.overflow = '';

      if (window.location.hash.startsWith('#blog=') && window.history && window.history.replaceState) {
        window.history.replaceState(null, '', '#blog');
      }
      if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
        lastFocusedEl.focus();
      }
    };

    if (blogModalClose) blogModalClose.addEventListener('click', closePostModal);
    if (blogModalBackdrop) blogModalBackdrop.addEventListener('click', closePostModal);
    if (blogLightboxClose) blogLightboxClose.addEventListener('click', closeLightbox);
    if (blogLightboxBackdrop) blogLightboxBackdrop.addEventListener('click', closeLightbox);

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (blogLightbox && !blogLightbox.hidden) {
        closeLightbox();
      } else if (!blogModal.hidden) {
        closePostModal();
      }
    });

    renderTagFilters();
    renderPostGrid();

    if (window.location.hash.startsWith('#blog=')) {
      const slugFromHash = decodeURIComponent(window.location.hash.slice('#blog='.length));
      if (posts.some((p) => p.slug === slugFromHash)) {
        const blogSection = document.getElementById('blog');
        if (blogSection) blogSection.scrollIntoView({ behavior: 'auto' });
        openPostModal(slugFromHash, false);
      }
    }
  }

});
