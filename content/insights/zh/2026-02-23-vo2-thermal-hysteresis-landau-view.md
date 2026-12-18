---
layout: post
title: |
  从朗道自由能看 VO₂ 热滞回及金属掺杂的影响
math: true
---

<div class="post-date">2026 年 2 月 23 日</div>

  <p>VO₂ 在室温附近发生金属–绝缘体相变（MIT），同时晶体结构在金红石相（R）与单斜相（M1）之间转变。实验中常观察到<strong>热滞回</strong>，即升温和降温时的相变温度不同。本文用一个简单的<strong>朗道自由能</strong>模型讨论两个问题。热滞回是如何产生的？掺入 W、Mo、Nb、Ru 等<strong>金属元素</strong>后，<strong>热滞回宽度</strong>为何往往会减小？</p>

  <hr>

  <h3>1. 一阶相变的朗道自由能</h3>
  <p>引入序参量 <strong>\(\eta\)</strong> 来区分两相。根据研究对象的不同，\(\eta\) 可以表示引起对称性破缺的晶格畸变程度（如 V–V 二聚化振幅），也可用作描述电子与晶格耦合的有效序参量。能描述<strong>一阶相变</strong>的最简朗道自由能展开式为</p>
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

  <h3>2. 热滞回的起源——亚稳态、能垒与失稳极限</h3>
  <p>考察自由能曲线随温度的变化，就能看出一阶相变为何会伴随热滞回。</p>
  <ol>
    <li><strong>两相在一定温度范围内均可局域稳定。</strong>当体系原先所处的<strong>局域极小值</strong>不再是全局最低点时，体系仍可能停留在该处，处于亚稳态。</li>
    <li><strong>两个极小值之间存在有限能垒。</strong>体系需要越过能垒或通过新相形核完成转变，因此实际相变温度可能偏离两相平衡共存的温度。</li>
    <li><strong>在理想情况下，亚稳相可维持到失稳极限（旋节线）。</strong>升温时，低温相可以过热，直至对应的自由能极小值消失。降温时，高温相也可在过冷状态下维持到其极小值消失。</li>
  </ol>
  <p>在失稳极限处，自由能同时满足以下两个条件。</p>
  <div class="formula-block">
    \[ \frac{\partial F}{\partial \eta}=0, \qquad \frac{\partial^2 F}{\partial \eta^2}=0. \]
  </div>
  <p>当序参量非零时，失稳点满足</p>
  <div class="formula-block">
    \[ \eta_{\mathrm{sp}}^{2} = -\frac{b}{3c} \quad (b<0), \qquad a_{\uparrow} = \frac{b^{2}}{3c}. \]
  </div>
  <p>对于 \(\eta = 0\) 分支，稳定性取决于</p>
  <div class="formula-block">
    \[ \left.\frac{\partial^2 F}{\partial \eta^2}\right|_{\eta=0} = 2a, \quad \Rightarrow \quad a_{\downarrow}=0. \]
  </div>
  <p>代入 \(a(T)=\alpha(T-T_0)\)，即可求得升温和降温时的失稳温度</p>
  <div class="formula-block">
    \[ T_{\uparrow} = T_0 + \frac{b^2}{3\alpha c}, \qquad T_{\downarrow} = T_0. \]
  </div>
  <p>两个失稳温度之差给出了模型中的<strong>最大本征热滞回宽度</strong></p>
  <div class="formula-block">
    \[ \Delta T_{\mathrm{spin}} = T_{\uparrow}-T_{\downarrow} = \frac{b^2}{3\alpha c}. \]
  </div>
  <p><strong>在这一模型中</strong>，一阶相变特征越强（\(|b|\) 相对于 \(c\) 越大），两相之间的能垒就越高，亚稳态可维持的温区也越宽，因而热滞回越明显。</p>

  <hr>

  <h3>3. 金属掺杂为何常使热滞回宽度减小？</h3>
  <p>一些金属掺杂的 VO₂ 样品在实验中表现出较低的相变温度和较窄的热滞回区间。可能的原因有两方面。热力学上，掺杂可能<strong>减弱一阶相变特征</strong>。动力学上，掺杂可能<strong>促进新相形核和畴壁运动</strong>。</p>

  <h4>3.1 掺杂对一阶相变特征的影响</h4>
  <p>掺杂会使朗道系数发生重整化。用随掺杂浓度变化的有效系数表示本征热滞回宽度，可得</p>
  <div class="formula-block">
    \[ \Delta T_{\mathrm{spin}}(x) \propto \frac{b_{\mathrm{eff}}(x)^2}{\alpha_{\mathrm{eff}}(x)\,c_{\mathrm{eff}}(x)}. \]
  </div>
  <p>实验中，掺杂往往使<strong>一阶相变特征减弱</strong>。在模型中，这可表现为 \(|b_{\mathrm{eff}}|\) 减小、\(c_{\mathrm{eff}}\) 增大，或两者同时发生。其他条件不变时，这两种变化都会使 \(\Delta T\) 减小，并降低相变能垒。</p>

  <h4>3.2 掺杂对形核和畴壁运动的影响</h4>
  <p>即使朗道自由能曲线仍有对应于亚稳态的极小值，新相的形核和相畴的生长也会显著影响<em>实验测得的</em>相变温度。掺杂金属元素往往会引入更多<strong>异质形核位点</strong>，还可能减小弹性失配，使<strong>畴壁更易运动</strong>。</p>

  <hr>

  <h3>4. 主要结论</h3>
  <ul>
    <li>在<strong>一阶相变的朗道模型</strong>中，自由能曲线上<strong>两个局域极小值之间的能垒</strong>使亚稳态得以维持，由此可解释 <strong>VO₂ 的热滞回</strong>。</li>
    <li>在最简朗道模型中，本征热滞回宽度满足 \(\Delta T \sim \frac{b^2}{\alpha c}\)。</li>
    <li>金属掺杂可通过减弱一阶相变特征、促进形核和相畴演化来<strong>减小热滞回宽度</strong>。</li>
  </ul>
