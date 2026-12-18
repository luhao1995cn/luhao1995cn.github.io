---
layout: post
title: |
  从朗道自由能看 VO₂ 热滞的起源及金属掺杂的抑制作用
math: true
---

<div class="post-date">2026 年 2 月 23 日</div>

  <p>VO₂ 以其在室温附近的金属–绝缘体相变（MIT）而闻名，这一相变伴随着金红石相（R）与单斜相（M1）之间的结构转变。实验中一个显著的特征是<strong>热滞</strong>，即升温和降温时的相变温度不同。本文借助简明的<strong>朗道自由能</strong>模型解释两个问题。热滞为何出现？掺入 W、Mo、Nb、Ru 等<strong>金属元素</strong>后，<strong>热滞宽度</strong>为何往往会减小？</p>

  <hr>

  <h3>1. 一阶相变的朗道自由能</h3>
  <p>引入序参量 <strong>\(\eta\)</strong> 来区分两个相。根据具体情形，\(\eta\) 可以表征破坏对称性的畸变程度，例如 V–V 二聚化的振幅，也可以视为等效的电子与结构耦合序参量。能描述<strong>一阶相变</strong>的最简朗道展开式为</p>
  <div class="formula-block">
    \[ F(\eta, T) = a(T)\eta^2 + b\eta^4 + c\eta^6, \quad c>0, \quad a(T) = \alpha (T - T_0). \]
  </div>
  <ul>
    <li>当 <strong>b > 0</strong> 时，通常发生<strong>二阶相变</strong>。自由能极小值的位置从 \(\eta = 0\) 连续移至 \(\eta \neq 0\)，两相之间<strong>不存在固有能垒</strong>。</li>
    <li>当 <strong>b < 0</strong> 且 <strong>c > 0</strong> 时，自由能曲线可能出现<strong>两个相互竞争的极小值</strong>（\(\eta = 0\) 和 \(\eta \neq 0\)），其间隔着一道<strong>能垒</strong>。这是<strong>一阶相变</strong>的本质特征。</li>
  </ul>
  <p>自由能的驻点条件为</p>
  <div class="formula-block">
    \[ \frac{\partial F}{\partial \eta} = 2\eta\left(a + 2b\eta^2 + 3c\eta^4\right) = 0. \]
  </div>
  <p>可见 \(\eta = 0\) 是其中一个解。令 \(x=\eta^2 \ge 0\)，则非零解满足</p>
  <div class="formula-block">
    \[ a + 2bx + 3cx^2 = 0. \]
  </div>

  <hr>

  <h3>2. 亚稳态、能垒与失稳极限如何产生热滞</h3>
  <p>从一阶相变的自由能曲线出发，便能自然地解释热滞这一热力学特征。</p>
  <ol>
    <li><strong>在一定温度范围内，两相都具有局域稳定性，因而可能出现亚稳态。</strong>即使原来的最低点已不再是全局最低点，体系仍可能停留在这一<strong>局域极小值</strong>处。</li>
    <li><strong>两个极小值之间存在有限能垒。</strong>相变需要跨越能垒或形成新相的晶核，因此实际转变不一定恰好发生在两相平衡共存的条件下。</li>
    <li><strong>到达稳定性极限（旋节线）时，体系发生相变。</strong>升温时，低温相可过热并持续存在，直至对应的极小值消失。降温时，高温相也可过冷并持续存在，直至其极小值消失。</li>
  </ol>
  <p>在数学上，稳定性极限同时满足以下两个条件。</p>
  <div class="formula-block">
    \[ \frac{\partial F}{\partial \eta}=0, \qquad \frac{\partial^2 F}{\partial \eta^2}=0. \]
  </div>
  <p>对于非零分支，相应的失稳点为</p>
  <div class="formula-block">
    \[ \eta_{\mathrm{sp}}^{2} = -\frac{b}{3c} \quad (b<0), \qquad a_{\uparrow} = \frac{b^{2}}{3c}. \]
  </div>
  <p>对于 \(\eta = 0\) 分支，稳定性取决于</p>
  <div class="formula-block">
    \[ \left.\frac{\partial^2 F}{\partial \eta^2}\right|_{\eta=0} = 2a, \quad \Rightarrow \quad a_{\downarrow}=0. \]
  </div>
  <p>将 \(a(T)=\alpha(T-T_0)\) 代入，得到对应的温度</p>
  <div class="formula-block">
    \[ T_{\uparrow} = T_0 + \frac{b^2}{3\alpha c}, \qquad T_{\downarrow} = T_0. \]
  </div>
  <p>由此得到<strong>最大本征热滞宽度</strong>的表达式</p>
  <div class="formula-block">
    \[ \Delta T_{\mathrm{spin}} = T_{\uparrow}-T_{\downarrow} = \frac{b^2}{3\alpha c}. \]
  </div>
  <p><strong>物理意义</strong>在于，一阶相变特征越显著（\(|b|\) 相对于 \(c\) 越大），能垒就越高，亚稳态存在的温区也越宽，因而热滞越明显。</p>

  <hr>

  <h3>3. 金属掺杂为何常使热滞回线变窄</h3>
  <p>实验中常观察到，金属掺杂既能降低相变温度，又能减小热滞宽度。在朗道理论框架下，可从两个互补的方面理解这一现象。<strong>从热力学上看，掺杂会减弱一阶相变特征</strong>。<strong>从动力学上看，掺杂有利于形核和相畴运动</strong>。</p>

  <h4>3.1 热力学机制：一阶相变特征减弱</h4>
  <p>掺杂会使朗道系数重整化，因此有</p>
  <div class="formula-block">
    \[ \Delta T_{\mathrm{spin}}(x) \propto \frac{b_{\mathrm{eff}}(x)^2}{\alpha_{\mathrm{eff}}(x)\,c_{\mathrm{eff}}(x)}. \]
  </div>
  <p>实验中常见的趋势是，掺杂使<strong>一阶相变特征减弱</strong>。在模型中，这对应于 \(|b_{\mathrm{eff}}|\) 减小、\(c_{\mathrm{eff}}\) 增大，或两者同时发生。这两种变化都会缩小 \(\Delta T\)，同时降低能垒。</p>

  <h4>3.2 动力学机制：形核更容易</h4>
  <p>即便朗道自由能曲线仍允许亚稳态存在，形核与相畴生长也会显著影响<em>实际观测到的</em>转变温度。金属掺杂通常会引入更多可作为<strong>形核中心</strong>的非均质位点，并减小弹性失配，从而有利于<strong>畴壁运动</strong>。</p>

  <hr>

  <h3>4. 主要结论</h3>
  <ul>
    <li><strong>VO₂ 的热滞</strong>可由<strong>一阶相变的朗道自由能曲线</strong>自然解释。曲线具有<strong>两个由能垒隔开的极小值</strong>。</li>
    <li>在最简朗道模型中，本征热滞宽度满足 \(\Delta T \sim \frac{b^2}{\alpha c}\)。</li>
    <li><strong>金属掺杂可减小热滞宽度</strong>，其机制包括减弱一阶相变特征，以及促进形核和相畴演化。</li>
  </ul>
