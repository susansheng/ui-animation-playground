import './CardAnimations.css';

export function FlipCard() {
  return (
    <div className="flip-card">
      <div className="flip-card-inner">
        <div className="flip-card-front">
          <h4>翻转卡片</h4>
          <p>悬停查看背面</p>
        </div>
        <div className="flip-card-back">
          <h4>背面内容</h4>
          <p>这是卡片的背面</p>
        </div>
      </div>
    </div>
  );
}

export function HoverLiftCard() {
  return (
    <div className="hover-lift-card">
      <h4>悬浮上升</h4>
      <p>鼠标悬停时卡片会上升</p>
    </div>
  );
}

export function GlowCard() {
  return (
    <div className="glow-card">
      <h4>发光边框</h4>
      <p>悬停时边框会发光</p>
    </div>
  );
}

export function TiltCard() {
  return (
    <div className="tilt-card">
      <h4>3D 倾斜</h4>
      <p>悬停时卡片会倾斜</p>
    </div>
  );
}

export function ExpandCard() {
  return (
    <div className="expand-card">
      <h4>展开效果</h4>
      <p>点击展开更多内容</p>
    </div>
  );
}

export function SlideCard() {
  return (
    <div className="slide-card">
      <div className="slide-card-content">
        <h4>滑动显示</h4>
        <p>悬停查看详情</p>
      </div>
      <div className="slide-card-overlay">
        <p>这是隐藏的内容</p>
      </div>
    </div>
  );
}

export function ShimmerCard() {
  return (
    <div className="shimmer-card">
      <h4>光泽闪过</h4>
      <p>持续的光泽效果</p>
    </div>
  );
}

export function BorderCard() {
  return (
    <div className="border-card">
      <h4>边框动画</h4>
      <p>渐变边框旋转</p>
    </div>
  );
}
