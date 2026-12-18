---
layout: post
title: |
  微测辐射热计入门——从 TCR、NETD 到 VO₂ 热滞回对成像的影响
math: true
---

<div class="post-date">2026 年 2 月 18 日</div>

  <p>人们常把非制冷红外热像仪描述成“能在室温下工作的热像仪”。要弄清它的灵敏度和响应速度为何相互制约，可以从单个像元入手。微测辐射热计的每个像元都是一个<strong>热–电耦合换能器</strong>，用几条基本方程就能描述它的工作过程。</p>

  <p>本文从微机电系统（MEMS）的<strong>关键热学参数</strong>出发，推导像元的响应率、时间常数和噪声等效温差（NETD），再讨论用 VO₂ 制备热敏电阻时，<strong>VO₂ 的热滞回</strong>会如何影响像元响应和红外图像。</p>

  <hr>

  <h3>1）像元如何将红外辐射转化为电信号？</h3>
  <p>微测辐射热计像元的工作过程可分为三步。</p>
  <ol>
    <li>在目标波段内<strong>吸收红外辐射</strong>。</li>
    <li>吸收的能量使像元<strong>升温</strong>。</li>
    <li>通过热敏电阻将温升转化为<strong>电信号</strong>。</li>
  </ol>
  <p>这三个环节分别受以下参数影响。</p>
  <ul>
    <li>光学参数包括吸收效率 \(\eta\)。</li>
    <li>热学参数包括热导 \(G_{th}\) 和热容 \(C_{th}\)。</li>
    <li>电学参数包括电阻 \(R\) 和电阻温度系数（TCR）\(\alpha = \frac{1}{R}\frac{dR}{dT}\)。</li>
  </ul>

  <hr>

  <h3>2）MEMS 结构的关键热学参数</h3>
  <h4>2.1 一阶热平衡方程</h4>
  <p>设 \(\Delta T(t) = T(t) - T_0\) 为像元相对于衬底的温升。</p>
  <div class="formula-block">
    \[ C_{th}\frac{d(\Delta T)}{dt} + G_{th}\Delta T = P_{abs}(t) \]
  </div>
  <p>其中，吸收功率为</p>
  <div class="formula-block">
    \[ P_{abs}(t) = \eta\, P_{in}(t) \]
  </div>
  <p>在<strong>稳态或低频极限</strong>下，有</p>
  <div class="formula-block">
    \[ \Delta T = \frac{P_{abs}}{G_{th}} = \frac{\eta P_{in}}{G_{th}} \]
  </div>
  <p>也就是说，吸收的红外辐射功率相同时，\(G_{th}\) 越小，温升越大。</p>

  <h4>2.2 热时间常数</h4>
  <div class="formula-block">
    \[ \tau = \frac{C_{th}}{G_{th}} \]
  </div>
  <p>设计像元时，需要兼顾灵敏度和响应速度。</p>
  <ul>
    <li>降低 \(G_{th}\) 可提高灵敏度，但也会减慢响应速度。</li>
    <li>降低 \(C_{th}\) 可加快响应，但其下限受机械性能和制备工艺限制。</li>
  </ul>
  <p>帧率越高，对热时间常数 \(\tau\) 的要求就越严格，因而不能一味降低 \(G_{th}\)。</p>

  <hr>

  <h3>3）TCR 如何影响电阻对温度变化的响应？</h3>
  <p>电阻温度系数（TCR）定义为</p>
  <div class="formula-block">
    \[ \alpha = \frac{1}{R}\frac{dR}{dT} \]
  </div>
  <p>在小信号条件下，电阻变化量为</p>
  <div class="formula-block">
    \[ \Delta R = \alpha R \Delta T \]
  </div>
  <p>代入前面得到的温升表达式，可得</p>
  <div class="formula-block">
    \[ \Delta R = \alpha R \frac{\eta P_{in}}{G_{th}} \]
  </div>
  <p>温升相同时，\(\alpha\) 的绝对值越大，电阻的相对变化幅度越大。在这个模型中，TCR <strong>不改变像元的固有热学特性</strong>。\(G_{th}\)、\(C_{th}\) 和 \(\tau\) 仍由 MEMS 结构决定。</p>

  <hr>

  <h3>4）读出电路的电压响应率与电热反馈</h3>
  <p>以一种常见的简化偏置电路为例。</p>
  <ul>
    <li>偏置电压 \(V_b\)</li>
    <li>像元电阻 \(R\)</li>
    <li>串联负载电阻 \(R_L\)</li>
    <li>输出电压取自 \(R_L\) 两端，即 \(V_{out} = I R_L\)</li>
  </ul>
  <p>电路中的电流为</p>
  <div class="formula-block">
    \[ I = \frac{V_b}{R + R_L} \]
  </div>
  <p>电阻发生微小变化时，相应的电流变化为</p>
  <div class="formula-block">
    \[ \delta I = -\frac{V_b}{(R+R_L)^2}\,\delta R = -\frac{V_b}{(R+R_L)^2}\,\alpha R\,\delta T \]
  </div>
  <p>输出电压的变化量为</p>
  <div class="formula-block">
    \[ \delta V_{out} = R_L\,\delta I \]
  </div>
  <p>忽略偏置引起的自热反馈时，直接代入 \(\delta T = \delta P_{abs}/G_{th}\) 即可得到电压响应率 \(S_v = \left|\frac{dV_{out}}{dP_{abs}}\right|\)，其大小与 \(|\alpha|/G_{th}\) 成正比。</p>
  <p>实际工作时，像元因偏置功率 \(P_b\) 而发热，温升又会改变电阻和偏置功率，由此形成<strong>电热反馈（ETF）</strong>。在模型中，可以用<strong>有效热导</strong>代替 \(G_{th}\) 来描述这一效应。</p>
  <div class="formula-block">
    \[ G_{eff} = G_{th} - \frac{dP_b}{dT} \]
  </div>
  <p>采用电压偏置时，有</p>
  <div class="formula-block">
    \[ P_b = I^2R = \frac{V_b^2 R}{(R+R_L)^2} \]
  </div>
  <p>利用 \( \frac{dR}{dT}=\alpha R \)，可得</p>
  <div class="formula-block">
    \[ \frac{dP_b}{dT} = \alpha P_b\frac{R_L - R}{R+R_L} \]
  </div>
  <p>代入有效热导的表达式，得到</p>
  <div class="formula-block">
    \[ G_{eff} = G_{th} - \alpha P_b\frac{R_L - R}{R+R_L} \]
  </div>
  <p>相应的低频电压响应率为</p>
  <div class="formula-block">
    \[ S_v = \left|\frac{dV_{out}}{dP_{abs}}\right| = \frac{R_L V_b |\alpha| R}{(R+R_L)^2}\cdot \frac{1}{|G_{eff}|} \]
  </div>
  <p>这里有两点值得注意。</p>
  <ul>
    <li>其他条件不变时，增大 \(|\alpha|\) 可直接提高电压响应率。</li>
    <li>\(\alpha\) 还会通过 \(G_{eff}\) 影响像元的<strong>稳定性</strong>。当 \(G_{eff}\) 接近 0 时，像元可能出现热失稳，响应发生突跳。</li>
  </ul>

  <hr>

  <h3>5）推导 NETD，分析 \(\alpha\) 对温度分辨能力的影响</h3>
  <p>噪声等效温差（NETD）是指使输出信噪比（SNR）等于 1 的场景温差。</p>
  <p>先用链式法则将场景温度与输出电压联系起来。</p>
  <div class="formula-block">
    \[ \frac{dV_{out}}{dT_{scene}} = \frac{dV_{out}}{dP_{abs}} \cdot \frac{dP_{abs}}{dT_{scene}} = S_v \cdot \eta \frac{dP_{in}}{dT_{scene}} \]
  </div>
  <p>由此可得</p>
  <div class="formula-block">
    \[ NETD = \frac{v_n}{\eta\, S_v \left|\frac{dP_{in}}{dT_{scene}}\right|} \]
  </div>
  <p>如何计算输出电压噪声 \(v_n\)？按噪声与响应率的关系，可以将噪声分为两类。</p>

  <h4>5.1 A 类噪声（与 \(S_v\) 不成正比的输出电压噪声）</h4>
  <p>这类噪声包括放大器和读出电路的电压噪声、约翰逊噪声和 1/f 噪声。将相应的噪声功率谱密度在带宽 \(B\) 内积分，得到</p>
  <div class="formula-block">
    \[ v_{A}^2 = \int_0^B v_{out,0}^2(f)\,df \]
  </div>
  <p>这类噪声对 NETD 的贡献为</p>
  <div class="formula-block">
    \[ NETD_A \propto \frac{1}{S_v} \propto \frac{|G_{eff}|}{|\alpha|} \]
  </div>
  <p>在这种情况下，<strong>增大 \(|\alpha|\)</strong> 确实有助于降低 NETD。</p>

  <h4>5.2 B 类噪声（折算到输入端的功率噪声）</h4>
  <p>热涨落噪声（TFN）和光子噪声都源于功率涨落，可用热输入端的噪声等效功率（NEP）描述。通过电压响应率 \(S_v\) 将其换算到输出端，得到电压噪声功率谱密度 \(S_v^2 NEP_{in}^2(f)\)。在带宽内积分，得到</p>
  <div class="formula-block">
    \[ v_{B}^2 = S_v^2 \int_0^B NEP_{in}^2(f)\,df \]
  </div>
  <p>计算 NETD 时，\(S_v\) 在分子和分母中相互抵消。</p>
  <div class="formula-block">
    \[ NETD_B = \frac{\sqrt{\int_0^B NEP_{in}^2(f)\,df}}{\eta\left|\frac{dP_{in}}{dT_{scene}}\right|} \]
  </div>
  <p>当<strong>B 类噪声占主导</strong>时，改变 \(\alpha\) <strong>对 NETD 的影响很小</strong>。此时，即使增大 \(\alpha\) 的绝对值来提高响应率，信号和噪声也会按相同比例放大。</p>
  <p>热涨落噪声常用下式表示。</p>
  <div class="formula-block">
    \[ NEP_{TFN} = \sqrt{4 k_B T^2 G_{th}} \]
  </div>
  <p>因此，热涨落噪声限定了 NETD 的下限，单靠调节 \(\alpha\) 无法突破这一下限。</p>

  <h4>5.3 两类噪声对 NETD 的共同贡献</h4>
  <div class="formula-block">
    \[ NETD^2 = \frac{\int_0^B v_{out,0}^2(f)\,df}{\eta^2 S_v^2\left(\frac{dP_{in}}{dT_{scene}}\right)^2} + \frac{\int_0^B NEP_{in}^2(f)\,df}{\eta^2\left(\frac{dP_{in}}{dT_{scene}}\right)^2} \]
  </div>
  <p>只有第一项含有 \(1/S_v^2\)。因此，增大 \(|\alpha|\) 只能直接降低第一项对 NETD 的贡献。</p>

  <hr>

  <h3>6）非制冷探测器也需要温控吗？</h3>
  <p>微测辐射热计焦平面阵列（FPA）无需冷却到深低温即可工作，因而称为“非制冷”探测器。为减小温度漂移的影响，实际系统仍可能利用片上温度传感器和补偿模型进行校正，并定期标定。必要时还可用热电制冷器（TEC）小幅调节工作温度，使其保持稳定。</p>

  <hr>

  <h3>7）VO₂ 热敏电阻的热滞回如何影响成像？</h3>
  <p>在金属–绝缘体相变附近，VO₂ 的 \(R(T)\) 曲线可能非常陡峭，有效 \(|\alpha|\) 也就可能很大。这一特性有利于提高响应率，但 VO₂ 通常还存在<strong>热滞回</strong>。</p>
  <p>在滞回区内，同一温度在升温和降温过程中可能对应不同的电阻值。单值函数 \(R = R(T)\) 因而不足以描述电阻与温度的关系，还需区分升温和降温分支。</p>
  <div class="formula-block">
    \[ R = R(T,\text{branch}),\quad \alpha = \alpha(T,\text{branch}) \]
  </div>

  <h4>7.1 对像元参数的影响</h4>
  <ul>
    <li><strong>响应率取决于热历史。</strong>在同一温度下，升温和降温分支上的 \(S_v\) 可能不同。</li>
    <li><strong>相变附近的线性近似可能失效。</strong>即使 \(\Delta T\) 很小，响应也可能发生突跳。</li>
    <li><strong>热响应可能变慢。</strong>类似于相变潜热的效应会增大有效热容 \(C_{eff}\)，从而延长热时间常数 \(\tau\)。</li>
    <li><strong>电热反馈可能导致失稳。</strong>在一定的偏置条件下，较大的 \(|\alpha|\) 会使 \(G_{eff}\) 趋近于零，增加热失稳的风险。</li>
  </ul>

  <h4>7.2 对噪声的影响</h4>
  <p>在相变附近，薄膜的 1/f 噪声可能增强，也可能出现随机电报噪声（RTN）。像元之间的相变温度 \(T_c\) 和热滞回宽度若存在差异，还可能加剧固定图样噪声（FPN）。</p>

  <h4>7.3 图像中可能出现的现象</h4>
  <p><strong>（1）残影或“热记忆”。</strong>例如，手移开后，画面中仍留有明亮的手形残影，持续时间比简单热扩散模型的预测值更长。</p>
  <p><strong>（2）闪烁斑点。</strong>在 VO₂ 相变附近，相畴切换可能使个别像元在两个亮度等级之间反复跳变。</p>
  <p><strong>（3）灰度分层。</strong>原本连续的灰度过渡变成阶梯状。</p>
  <p><strong>（4）辐射测量结果与升降温过程有关。</strong>对同一场景成像时，系统在升温和降温过程中得到的图像可能不同。</p>
  <p><strong>（5）固定图样噪声随温度变化。</strong>环境温度改变时，图像中明暗不均的图样也会明显改变。</p>

  <h4>7.4 哪些应用可以利用 VO₂ 的热滞回？</h4>
  <p>在事件检测、阈值检测、对比度增强和神经形态传感等应用中，可以考虑利用 VO₂ 的非线性响应和记忆效应。</p>

  <hr>

  <h3>8）分析像元性能时，我关注的几个要点</h3>
  <ul>
    <li><strong>MEMS 结构的热学特性</strong>决定稳态温升 \(\Delta T = P_{abs}/G_{th}\) 和热时间常数 \(\tau = C_{th}/G_{th}\)。</li>
    <li><strong>热敏电阻</strong>将温升转化为电阻变化 \(\Delta R = \alpha R \Delta T\)，进而影响电压响应率。</li>
    <li>当输出电压噪声占主导时，<strong>增大 \(\alpha\) 的绝对值有助于降低 NETD</strong>。</li>
    <li><strong>VO₂ 的热滞回</strong>使像元响应具有非线性，并取决于此前的升降温过程。</li>
  </ul>

  <hr>
