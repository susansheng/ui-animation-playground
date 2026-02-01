import { useState } from 'react';
import './App.css';
import CategoryNav from './components/CategoryNav';
import AnimationCard from './components/AnimationCard';
import {
  RippleButton,
  ShineButton,
  PulseButton,
  BounceButton,
  GradientButton,
  ScaleButton,
  SlideButton,
  GlowButton,
} from './animations/ButtonAnimations';
import {
  TypingText,
  FadeInText,
  SlideUpText,
  GlitchText,
  WaveText,
  GradientText,
  NeonText,
  BounceText,
} from './animations/TextAnimations';
import {
  PulseBadge,
  BounceBadge,
  ShakeBadge,
  GlowBadge,
  FlipBadge,
  RotateBadge,
  HeartbeatBadge,
  BlinkBadge,
} from './animations/BadgeAnimations';
import {
  FlipCard,
  HoverLiftCard,
  GlowCard,
  TiltCard,
  ExpandCard,
  SlideCard,
  ShimmerCard,
  BorderCard,
} from './animations/CardAnimations';

const categories = ['全部', '按钮', '文字', '标签/徽章', '卡片'];

const animations = {
  按钮: [
    { title: '涟漪效果', description: '点击时产生涟漪扩散', component: <RippleButton /> },
    { title: '光泽扫过', description: '悬停时光泽从左到右扫过', component: <ShineButton /> },
    { title: '脉冲效果', description: '持续的缩放脉冲动画', component: <PulseButton /> },
    { title: '弹跳按钮', description: '悬停时上下弹跳', component: <BounceButton /> },
    { title: '渐变流动', description: '渐变色持续流动', component: <GradientButton /> },
    { title: '缩放反馈', description: '悬停放大，点击缩小', component: <ScaleButton /> },
    { title: '滑动填充', description: '从左到右填充颜色', component: <SlideButton /> },
    { title: '发光边框', description: '悬停时边框发光', component: <GlowButton /> },
  ],
  文字: [
    { title: '打字效果', description: '模拟打字机逐字输入', component: <TypingText /> },
    { title: '渐显文字', description: '文字淡入淡出', component: <FadeInText /> },
    { title: '滑入效果', description: '从下往上滑入', component: <SlideUpText /> },
    { title: '故障艺术', description: '赛博朋克故障效果', component: <GlitchText /> },
    { title: '波浪文字', description: '文字逐个上下波动', component: <WaveText /> },
    { title: '渐变流动', description: '渐变色在文字上流动', component: <GradientText /> },
    { title: '霓虹灯', description: '发光的霓虹灯效果', component: <NeonText /> },
    { title: '弹跳文字', description: '文字逐个弹跳', component: <BounceText /> },
  ],
  '标签/徽章': [
    { title: '脉冲徽章', description: '周期性脉冲缩放', component: <PulseBadge /> },
    { title: '弹跳徽章', description: '上下弹跳动画', component: <BounceBadge /> },
    { title: '摇晃徽章', description: '左右摇晃提醒', component: <ShakeBadge /> },
    { title: '发光徽章', description: '周期性发光效果', component: <GlowBadge /> },
    { title: '翻转徽章', description: '3D 翻转动画', component: <FlipBadge /> },
    { title: '旋转徽章', description: '持续旋转', component: <RotateBadge /> },
    { title: '心跳徽章', description: '模拟心跳缩放', component: <HeartbeatBadge /> },
    { title: '闪烁徽章', description: '透明度闪烁', component: <BlinkBadge /> },
  ],
  卡片: [
    { title: '翻转卡片', description: '悬停时 3D 翻转', component: <FlipCard /> },
    { title: '悬浮上升', description: '悬停时上升并加深阴影', component: <HoverLiftCard /> },
    { title: '发光边框', description: '悬停时边框发光', component: <GlowCard /> },
    { title: '3D 倾斜', description: '悬停时 3D 透视倾斜', component: <TiltCard /> },
    { title: '展开效果', description: '点击展开显示更多', component: <ExpandCard /> },
    { title: '滑动显示', description: '悬停时滑入覆盖层', component: <SlideCard /> },
    { title: '光泽闪过', description: '持续的光泽扫过', component: <ShimmerCard /> },
    { title: '边框动画', description: '渐变边框旋转', component: <BorderCard /> },
  ],
};

function App() {
  const [activeCategory, setActiveCategory] = useState('全部');

  const getFilteredAnimations = () => {
    if (activeCategory === '全部') {
      return Object.entries(animations).flatMap(([category, items]) =>
        items.map((item) => ({ ...item, category }))
      );
    }
    return animations[activeCategory as keyof typeof animations].map((item) => ({
      ...item,
      category: activeCategory,
    }));
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>UI 动效 Playground</h1>
        <p>探索市面上常见的 UI 动效灵感</p>
      </header>

      <CategoryNav
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <div className="animations-grid">
        {getFilteredAnimations().map((animation, index) => (
          <AnimationCard
            key={`${animation.category}-${index}`}
            title={animation.title}
            description={animation.description}
          >
            {animation.component}
          </AnimationCard>
        ))}
      </div>
    </div>
  );
}

export default App;
