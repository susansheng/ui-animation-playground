import './TextAnimations.css';

export function TypingText() {
  return (
    <div className="typing-text">
      正在打字的效果...
    </div>
  );
}

export function FadeInText() {
  return (
    <div className="fade-in-text">
      渐显文字效果
    </div>
  );
}

export function SlideUpText() {
  return (
    <div className="slide-up-text">
      从下往上滑入
    </div>
  );
}

export function GlitchText() {
  return (
    <div className="glitch-text" data-text="故障艺术效果">
      故障艺术效果
    </div>
  );
}

export function WaveText() {
  return (
    <div className="wave-text">
      {'波浪文字效果'.split('').map((char, i) => (
        <span key={i} style={{ animationDelay: `${i * 0.1}s` }}>
          {char}
        </span>
      ))}
    </div>
  );
}

export function GradientText() {
  return (
    <div className="gradient-text">
      渐变流动文字
    </div>
  );
}

export function NeonText() {
  return (
    <div className="neon-text">
      霓虹灯效果
    </div>
  );
}

export function BounceText() {
  return (
    <div className="bounce-text">
      {'弹跳文字'.split('').map((char, i) => (
        <span key={i} style={{ animationDelay: `${i * 0.1}s` }}>
          {char}
        </span>
      ))}
    </div>
  );
}
