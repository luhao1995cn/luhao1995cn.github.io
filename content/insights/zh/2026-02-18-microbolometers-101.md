---
layout: post
title: |
  微测辐射热计入门：MEMS 核心参数、TCR 与 NETD 推导及 VO₂ 热滞对红外图像的影响
math: true
---

<div class="post-date">2026 年 2 月 18 日</div>

  <p>我常听人把非制冷红外成像系统说成“能在室温下工作的热像仪”。要理解其工作原理，还得从像元入手。微测辐射热计的每个像元都是一个<strong>热电耦合换能器</strong>。只要写出几条最基本的方程，大多数性能指标之间的制约关系就一目了然。</p>

  <p>本文从 <strong>MEMS 核心参数</strong>出发，推导响应率、时间常数和噪声等效温差（NETD）等关键关系，再讨论采用<strong>具有热滞效应的 VO₂</strong> 作为热敏电阻材料会产生哪些影响，以及这些影响可能如何体现在图像中。</p>

  <hr>

  <h3>1）微测辐射热计像元的三个工作环节</h3>
  <p>一个微测辐射热计像元的工作过程可分为三步。</p>
  <ol>
    <li>在目标波段内<strong>吸收红外辐射功率</strong></li>
    <li>将吸收的功率转化为<strong>温升</strong></li>
    <li>通过热敏电阻将温升转化为<strong>电信号</strong></li>
  </ol>
  <p>因此，可以从三个方面调节像元的响应。</p>
  <ul>
    <li>光学方面取决于吸收效率 \(\eta\)</li>
    <li>热学方面取决于热导 \(G_{th}\) 和热容 \(C_{th}\)</li>
    <li>电学方面取决于电阻 \(R\) 和电阻温度系数（TCR）\(\alpha = \frac{1}{R}\frac{dR}{dT}\)</li>
  </ul>

  <hr>

  <h3>2）MEMS 核心热学参数及其作用</h3>
  <h4>2.1 热平衡（一阶系统）</h4>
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
  <p>由此可见，设计时需要权衡以下因素。</p>
  <ul>
    <li>降低 \(G_{th}\) 可提高灵敏度，但也会减慢响应速度。</li>
    <li>降低 \(C_{th}\) 可加快响应，但其下限受机械性能和制备工艺限制。</li>
  </ul>
  <p>要实现较高的帧率，就必须让 \(\tau\) 保持较小的数值，因此不能一味降低 \(G_{th}\)。</p>

  <hr>

  <h3>3）热电转换中 TCR 的作用</h3>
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
  <p>因此，\(\alpha\) 直接决定温度变化能转化为多大的电信号变化。它<strong>不会改变</strong>热学模型本身，\(G_{th}\)、\(C_{th}\) 和 \(\tau\) 仍由 MEMS 结构决定。</p>

  <hr>

  <h3>4）简单读出电路的响应率及电热反馈的影响</h3>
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
  <p>实际像元中，偏置功率 \(P_b\) 会使像元发热，从而产生<strong>电热反馈（ETF）</strong>。要在模型中计入这一效应，可以将 \(G_{th}\) 替换为<strong>有效热导</strong>。</p>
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
  <p>因此，有</p>
  <div class="formula-block">
    \[ G_{eff} = G_{th} - \alpha P_b\frac{R_L - R}{R+R_L} \]
  </div>
  <p>相应的低频电压响应率为</p>
  <div class="formula-block">
    \[ S_v = \left|\frac{dV_{out}}{dP_{abs}}\right| = \frac{R_L V_b |\alpha| R}{(R+R_L)^2}\cdot \frac{1}{|G_{eff}|} \]
  </div>
  <p>这里有两点值得注意。</p>
  <ul>
    <li>增大 \(|\alpha|\) 可直接提高响应率。</li>
    <li>\(\alpha\) 还会通过 \(G_{eff}\) 影响像元的<strong>稳定性</strong>。当 \(G_{eff}\) 接近 0 时，像元可能出现热失稳，响应发生突跳。</li>
  </ul>

  <hr>

  <h3>5）从 NETD 的简要推导看 \(\alpha\) 在哪些条件下能改善性能</h3>
  <p>噪声等效温差（NETD）是指使信噪比 SNR = 1 所需的被测场景温度变化量。</p>
  <p>先用链式法则将场景温度与输出电压联系起来。</p>
  <div class="formula-block">
    \[ \frac{dV_{out}}{dT_{scene}} = \frac{dV_{out}}{dP_{abs}} \cdot \frac{dP_{abs}}{dT_{scene}} = S_v \cdot \eta \frac{dP_{in}}{dT_{scene}} \]
  </div>
  <p>由此可得</p>
  <div class="formula-block">
    \[ NETD = \frac{v_n}{\eta\, S_v \left|\frac{dP_{in}}{dT_{scene}}\right|} \]
  </div>
  <p>关键在于如何对 \(v_n\) 建模。我认为将噪声分为以下两类最便于理解。</p>

  <h4>5.1 A 类：输出电压噪声（不随 \(S_v\) 成比例变化）</h4>
  <p>这类噪声已存在于电路输出端，例如放大器或读出电路的电压噪声、约翰逊噪声和 1/f 噪声。在带宽 \(B\) 内积分可得</p>
  <div class="formula-block">
    \[ v_{A}^2 = \int_0^B v_{out,0}^2(f)\,df \]
  </div>
  <p>它们对 NETD 的贡献满足以下比例关系。</p>
  <div class="formula-block">
    \[ NETD_A \propto \frac{1}{S_v} \propto \frac{|G_{eff}|}{|\alpha|} \]
  </div>
  <p>在这种情况下，<strong>增大 \(|\alpha|\)</strong> 确实有助于降低 NETD。</p>

  <h4>5.2 B 类：输入功率噪声（以热输入端噪声等效功率 NEP 表示）</h4>
  <p>这类噪声源于功率涨落，经 \(S_v\) 转化为输出电压噪声，典型例子包括热涨落噪声（TFN）和光子噪声。相应的输出电压噪声功率谱密度为 \(S_v^2 NEP_{in}^2(f)\)，因此有</p>
  <div class="formula-block">
    \[ v_{B}^2 = S_v^2 \int_0^B NEP_{in}^2(f)\,df \]
  </div>
  <p>计算 NETD 时，\(S_v\) 在分子和分母中相互抵消。</p>
  <div class="formula-block">
    \[ NETD_B = \frac{\sqrt{\int_0^B NEP_{in}^2(f)\,df}}{\eta\left|\frac{dP_{in}}{dT_{scene}}\right|} \]
  </div>
  <p><strong>关于 \(\alpha\) 的关键结论是</strong>，当 B 类噪声占主导时，NETD <strong>几乎与 \(\alpha\) 无关</strong>。</p>
  <p>热涨落噪声常用下式表示。</p>
  <div class="formula-block">
    \[ NEP_{TFN} = \sqrt{4 k_B T^2 G_{th}} \]
  </div>
  <p>热涨落噪声由此给出了一个下限，仅靠调节 \(\alpha\) 无法突破这一下限。</p>

  <h4>5.3 两类噪声的合并表达式</h4>
  <div class="formula-block">
    \[ NETD^2 = \frac{\int_0^B v_{out,0}^2(f)\,df}{\eta^2 S_v^2\left(\frac{dP_{in}}{dT_{scene}}\right)^2} + \frac{\int_0^B NEP_{in}^2(f)\,df}{\eta^2\left(\frac{dP_{in}}{dT_{scene}}\right)^2} \]
  </div>
  <p>仅第一项含有 \(1/S_v^2\)，因此只有这一项会直接受益于 \(|\alpha|\) 的增大。</p>

  <hr>

  <h3>6）非制冷探测器也需要温控吗？</h3>
  <p>微测辐射热计焦平面阵列（FPA）之所以称为“非制冷”，是因为无需将其冷却至深低温。实际系统中仍可能采用片上温度传感与补偿模型、定期校准，必要时还可通过热电制冷器（TEC）等方式小幅调节温度，使其保持稳定。</p>

  <hr>

  <h3>7）采用具有热滞效应的 VO₂ 热敏电阻会怎样？</h3>
  <p>VO₂ 的吸引力在于，金属–绝缘体相变附近的 \(R(T)\) 曲线可能十分陡峭，意味着有效 \(|\alpha|\) 可能很大。困难在于 VO₂ 通常存在<strong>热滞效应</strong>。</p>
  <p>从数学上说，单值函数 \(R = R(T)\) 已不足以描述这一关系，还需区分升温和降温分支。</p>
  <div class="formula-block">
    \[ R = R(T,\text{branch}),\quad \alpha = \alpha(T,\text{branch}) \]
  </div>

  <h4>7.1 对像元参数的影响</h4>
  <ul>
    <li><strong>响应率取决于热历史。</strong>升温与降温分支上的 \(S_v\) 不同。</li>
    <li><strong>相变附近的线性关系失效。</strong>很小的 \(\Delta T\) 也可能引起响应突跳。</li>
    <li><strong>有效热响应的动态特性可能改变。</strong>类似潜热的效应会增大 \(C_{eff}\)，进而增大 \(\tau\)。</li>
    <li><strong>电热反馈导致失稳的风险升高。</strong>较大的 \(|\alpha|\) 会使 \(G_{eff}\) 接近失稳条件。</li>
  </ul>

  <h4>7.2 对噪声的影响</h4>
  <p>相变附近，薄膜的 1/f 噪声可能增强，也可能出现随机电报噪声（RTN）。各像元的 \(T_c\) 和热滞宽度也可能存在差异，进而加剧固定图样噪声（FPN）。</p>

  <h4>7.3 图像中可能出现的现象</h4>
  <p><strong>（1）残影或“热记忆”。</strong>画面中的明亮手形残影比单纯按热扩散模型预测的持续时间更长。</p>
  <p><strong>（2）闪烁斑点（相畴切换）。</strong>在 VO₂ 相变附近，零星像元在两个亮度等级之间来回跳变。</p>
  <p><strong>（3）灰度分层。</strong>原本平滑的灰度过渡呈现出阶梯状的分区。</p>
  <p><strong>（4）辐射测量结果取决于温度变化方向。</strong>系统升温和降温时，同一场景呈现出不同的图像。</p>
  <p><strong>（5）固定图样噪声随温度变化。</strong>图像中不均匀分布的图样会随环境温度显著改变。</p>

  <h4>7.4 VO₂ 的热滞效应何时能成为优势？</h4>
  <p>对于事件或阈值检测、对比度增强以及神经形态传感等应用，VO₂ 的非线性和记忆效应可能恰好是所需的特性。</p>

  <hr>

  <h3>8）我在分析像元性能时关注的几个要点</h3>
  <ul>
    <li><strong>MEMS 结构的热学特性</strong>决定温升 \(\Delta T = P_{abs}/G_{th}\) 和时间常数 \(\tau = C_{th}/G_{th}\)。</li>
    <li><strong>热敏电阻</strong>决定 \(\Delta R = \alpha R \Delta T\)，进而影响响应率。</li>
    <li>只有在输出电压噪声占主导时，才能通过<strong>调节 \(\alpha\) 改善 NETD</strong>。</li>
    <li><strong>VO₂ 的热滞效应</strong>会使像元表现出依赖热历史的非线性响应。</li>
  </ul>

  <hr>
