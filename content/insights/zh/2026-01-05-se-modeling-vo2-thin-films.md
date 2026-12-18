---
layout: post
title: |
  VO₂ 薄膜的光谱椭偏分析与光学建模
math: true
---

<p>如何从光谱椭偏测量结果中提取 VO₂ 薄膜的光学参数？下面介绍拟合所用的基本原理和常见模型。</p>

  <h3>光谱椭偏法（SE）</h3>
  <p>光谱椭偏法测量的是 p 偏振光与 s 偏振光的复振幅反射系数之比 $\rho$。</p>
  <div class="formula-block">
    $$\rho(\lambda,\theta) = \frac{r_p}{r_s} = \tan\Psi \cdot e^{i\Delta}$$
  </div>
  <p>式中，$r_p$ 和 $r_s$ 分别表示 p 偏振光和 s 偏振光在入射角 $\theta$、波长 $\lambda$ 下的菲涅耳反射系数。椭偏角 $\Psi$ 的正切值为振幅比，$\Delta$ 为相位差。</p>

  <p>对于由环境介质、薄膜和衬底组成的分层体系，可用特征矩阵法（传输矩阵法）计算 $r_{p,s}$。若单层薄膜的厚度为 $d$、复折射率为 $\tilde{n}_f = n_f + i k_f$，衬底的复折射率为 $\tilde{n}_s$，则有</p>
  <div class="formula-block">
    $$r_{p,s} = \frac{r_{01}^{p,s} + r_{12}^{p,s} e^{2i\beta}}{1 + r_{01}^{p,s} r_{12}^{p,s} e^{2i\beta}}, \qquad \beta = \frac{2\pi}{\lambda} \tilde{n}_f d \cos\theta_f$$
  </div>
  <p>式中，$\theta_f$ 是膜内折射角，可由斯涅尔定律求得。$r_{ij}^{p,s}$ 表示 $i\!-\!j$ 界面处的菲涅耳反射系数。</p>

  <p>拟合时，调节模型参数，使计算光谱与实测光谱 $\{\Psi(\lambda), \Delta(\lambda)\}$ 之间的加权残差平方和最小。目标函数为</p>
  <div class="formula-block">
    $$\chi^2 = \sum_i w_i \left[ (\Psi_i - \Psi_i^{\mathrm{mod}})^2 + (\Delta_i - \Delta_i^{\mathrm{mod}})^2 \right]$$
  </div>

  <h3>色散模型与 $n, k$ 的反演</h3>
  <p>对于这里讨论的薄膜体系，我们不直接从椭偏光谱反演折射率 $n$ 和消光系数 $k$。先选取满足因果律的介电函数模型 $\varepsilon(\omega) = \varepsilon_1 + i\varepsilon_2$，利用实测光谱拟合模型参数，再由下式计算折射率和消光系数。</p>
  <div class="formula-block">
    $$|\varepsilon| = \sqrt{\varepsilon_1^2 + \varepsilon_2^2}, \qquad n = \sqrt{\frac{|\varepsilon| + \varepsilon_1}{2}}, \qquad k = \sqrt{\frac{|\varepsilon| - \varepsilon_1}{2}}$$
  </div>

  <h4>M1 相 VO₂（绝缘态）的 Tauc–Lorentz 模型</h4>
  <div class="formula-block">
    $$\varepsilon_2^{\mathrm{TL}}(E) = \begin{cases} \dfrac{A C E_0 (E-E_g)^2}{E[(E^2-E_0^2)^2+C^2E^2]}, & E > E_g \\ 0, & E \le E_g \end{cases}$$
  </div>
  <p>介电函数的实部 $\varepsilon_1(E)$ 可由克拉默斯–克罗尼希关系积分求得。</p>

  <h4>R 相 VO₂（金属态）的 Drude–Lorentz 模型</h4>
  <div class="formula-block">
    $$\varepsilon(\omega) = \varepsilon_\infty - \frac{\omega_p^2}{\omega(\omega+i\gamma)} + \sum_j \frac{A_j E_j^2}{E_j^2-\omega^2-i\Gamma_j \omega}$$
  </div>

  <h3>光学带隙的确定</h3>
  <p>由消光系数可求得吸收系数 $\alpha(E) = \frac{4\pi k}{\lambda}$。以 $(\alpha E)^{1/m}$ 为纵坐标、光子能量 $E$ 为横坐标绘制 Tauc 图。若呈间接跃迁特征，取 $m=2$。若呈直接跃迁特征，取 $m=1/2$。将图中的线性段外推至横轴，交点对应的能量即为光学带隙 $E_g$。</p>
