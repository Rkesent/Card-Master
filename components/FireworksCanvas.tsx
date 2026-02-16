import React, { useEffect, useRef } from 'react';

interface FireworksCanvasProps {
  mode: 'grand' | 'confetti';
}

export const FireworksCanvas: React.FC<FireworksCanvasProps> = ({ mode }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // --- Particle Logic ---
    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      color: string;
      size: number;
      gravity: number;
      
      // Confetti specific
      shape: 'circle' | 'rect' | 'ribbon';
      rotation: number;
      rotationSpeed: number;
      oscillationSpeed: number;
      oscillationDistance: number;
      initialX: number;

      mode: 'grand' | 'confetti';

      constructor(canvasW: number, canvasH: number, mode: 'grand' | 'confetti', startX?: number, startY?: number) {
        this.mode = mode;
        this.life = 100;
        
        if (mode === 'grand') {
          // Burst
          this.x = startX || canvasW / 2;
          this.y = startY || canvasH / 2;
          const angle = Math.random() * Math.PI * 2;
          // SLOWER SPEED: Reduced for a more majestic, slow-motion explosion
          const speed = Math.random() * 3 + 1;
          this.vx = Math.cos(angle) * speed;
          this.vy = Math.sin(angle) * speed;
          // LOWER GRAVITY: Reduced so particles float longer
          this.gravity = 0.05;
          this.size = Math.random() * 3 + 1;
          const colors = ['#FFD700', '#FF4500', '#FF6347', '#FFFFFF', '#00FF7F', '#1E90FF'];
          this.color = colors[Math.floor(Math.random() * colors.length)];
          this.shape = 'circle';
          this.rotation = 0;
          this.rotationSpeed = 0;
          this.oscillationSpeed = 0;
          this.oscillationDistance = 0;
          this.initialX = this.x;
        } else {
          // Confetti - Falling from top
          this.x = Math.random() * canvasW;
          this.initialX = this.x;
          this.y = (Math.random() * canvasH) - canvasH; // Start distributed above
          this.vx = 0;
          
          // SLOWED DOWN: 0.8 to 2.3 pixels per frame
          this.vy = Math.random() * 1.5 + 0.8; 

          this.gravity = 0;
          this.size = Math.random() * 8 + 6;
          
          const rand = Math.random();
          if (rand < 0.33) this.shape = 'circle';
          else if (rand < 0.66) this.shape = 'rect';
          else this.shape = 'ribbon';

          const colors = ['#FFD700', '#FDB931', '#FFFFFF', '#FF6B6B', '#4ECDC4', '#FFE66D'];
          this.color = colors[Math.floor(Math.random() * colors.length)];
          
          this.rotation = Math.random() * 360;
          // SLOWED DOWN: Slower rotation
          this.rotationSpeed = (Math.random() - 0.5) * 2; 
          
          this.oscillationSpeed = (Math.random() * 0.01) + 0.005; // Slower sway
          this.oscillationDistance = (Math.random() * 40) + 20;
        }
      }

      update(canvasH: number) {
        if (this.mode === 'grand') {
           this.x += this.vx;
           this.y += this.vy;
           this.vy += this.gravity;
           // SLOWER DECAY: Particles last longer
           this.life -= 0.8;
           this.size *= 0.99;
        } else {
           // Confetti
           this.y += this.vy;
           this.rotation += this.rotationSpeed;
           this.x = this.initialX + Math.sin(this.y * this.oscillationSpeed) * this.oscillationDistance;

           if (this.y > canvasH) {
             this.y = -20;
             this.initialX = Math.random() * canvas.width;
           }
        }
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.save();
        if (this.mode === 'grand') {
           ctx.globalAlpha = Math.max(0, this.life / 100);
           ctx.fillStyle = this.color;
           ctx.beginPath();
           ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
           ctx.fill();
        } else {
           // Confetti
           ctx.globalAlpha = 1;
           ctx.translate(this.x, this.y);
           ctx.rotate((this.rotation * Math.PI) / 180);
           
           if (this.shape === 'rect') {
             ctx.fillStyle = this.color;
             ctx.fillRect(-this.size/2, -this.size/2, this.size, this.size);
           } else if (this.shape === 'circle') {
             ctx.fillStyle = this.color;
             ctx.beginPath();
             ctx.arc(0, 0, this.size/2, 0, Math.PI * 2);
             ctx.fill();
           } else if (this.shape === 'ribbon') {
             ctx.strokeStyle = this.color;
             ctx.lineWidth = 3;
             ctx.beginPath();
             ctx.moveTo(-this.size/2, -this.size/2);
             ctx.lineTo(this.size/2, this.size/2);
             ctx.stroke();
           }
        }
        ctx.restore();
      }
    }

    let ticker = 0;
    
    // Init confetti if mode is confetti
    if (mode === 'confetti') {
        for (let i = 0; i < 70; i++) {
            particles.push(new Particle(canvas.width, canvas.height, 'confetti'));
        }
    }

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      if (mode === 'grand') {
        // Spawning bursts
        if (ticker % 40 === 0) {
          const startX = Math.random() * canvas.width;
          const startY = Math.random() * (canvas.height * 0.6) + 50;
          for (let i = 0; i < 40; i++) {
            particles.push(new Particle(canvas.width, canvas.height, 'grand', startX, startY));
          }
        }
      }

      // Update & Draw
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update(canvas.height);
        p.draw(ctx);
        if (p.mode === 'grand' && p.life <= 0) {
          particles.splice(i, 1);
        }
      }

      ticker++;
      animationFrameId = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mode]);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />;
};
