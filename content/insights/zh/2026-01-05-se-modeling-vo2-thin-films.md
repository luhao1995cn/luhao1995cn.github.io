---
layout: post
title: |
  VO₂ 薄膜的光谱椭偏建模
math: true
---

<p>本文介绍如何根据 VO₂ 薄膜的光谱椭偏测量结果拟合光学参数。</p>

  <h3>光谱椭偏法（SE）</h3>
  <p>椭偏测量给出两种偏振光的复反射系数之比 $\rho$。</p>
  <div class="formula-block">
    $$\rho(\lambda,\theta) = \frac{r_p}{r_s} = \tan\Psi \cdot e^{i\Delta}$$
  </div>
  <p>其中，$r_p$ 和 $r_s$ 分别为入射角为 $\theta$、波长为 $\lambda$ 时，p 偏振光和 s 偏振光的菲涅耳反射系数。椭偏参数 $\Psi$ 和 $\Delta$ 分别表征振幅比和相位差。</p>

  <p>对于由环境介质、薄膜和衬底组成的分层体系，可用特征矩阵法（传输矩阵法）计算 $r_{p,s}$。若单层薄膜的厚度为 $d$、复折射率为 $\tilde{n}_f = n_f + i k_f$，衬底的复折射率为 $\tilde{n}_s$，则有</p>
  <div class="formula-block">
    $$r_{p,s} = \frac{r_{01}^{p,s} + r_{12}^{p,s} e^{2i\beta}}{1 + r_{01}^{p,s} r_{12}^{p,s} e^{2i\beta}}, \qquad \beta = \frac{2\pi}{\lambda} \tilde{n}_f d \cos\theta_f$$
  </div>
  <p>其中，$\theta_f$ 为根据斯涅尔定律求得的膜内折射角，$r_{ij}^{p,s}$ 为 $i\!-\!j$ 界面处的菲涅耳系数。</p>

  <p>拟合时，将模型光谱与实测光谱 $\{\Psi(\lambda), \Delta(\lambda)\}$ 进行比较，使下列加权最小二乘目标函数达到最小值。</p>
  <div class="formula-block">
    $$\chi^2 = \sum_i w_i \left[ (\Psi_i - \Psi_i^{\mathrm{mod}})^2 + (\Delta_i - \Delta_i^{\mathrm{mod}})^2 \right]$$
  </div>

  <h3>色散模型与 $n, k$ 的反演</h3>
  <p>光谱椭偏法无法直接反演 $n$ 和 $k$。通常先将满足因果关系的介电函数 $\varepsilon(\omega) = \varepsilon_1 + i\varepsilon_2$ 参数化，再对实测光谱进行拟合。拟合完成后，即可由下式求得折射率和消光系数。</p>
  <div class="formula-block">
    $$|\varepsilon| = \sqrt{\varepsilon_1^2 + \varepsilon_2^2}, \qquad n = \sqrt{\frac{|\varepsilon| + \varepsilon_1}{2}}, \qquad k = \sqrt{\frac{|\varepsilon| - \varepsilon_1}{2}}$$
  </div>

  <h4>绝缘态 M1 相 VO₂ 的 Tauc–Lorentz 模型</h4>
  <div class="formula-block">
    $$\varepsilon_2^{\mathrm{TL}}(E) = \begin{cases} \dfrac{A C E_0 (E-E_g)^2}{E[(E^2-E_0^2)^2+C^2E^2]}, & E > E_g \\ 0, & E \le E_g \end{cases}$$
  </div>
  <p>其中，$\varepsilon_1(E)$ 通过克拉默斯–克罗尼希积分求得。</p>

  <h4>金属态 R 相 VO₂ 的 Drude–Lorentz 模型</h4>
  <div class="formula-block">
    $$\varepsilon(\omega) = \varepsilon_\infty - \frac{\omega_p^2}{\omega(\omega+i\gamma)} + \sum_j \frac{A_j E_j^2}{E_j^2-\omega^2-i\Gamma_j \omega}$$
  </div>

  <h3>禁带宽度的提取</h3>
  <p>吸收系数为 $\alpha(E) = \frac{4\pi k}{\lambda}$。以 $(\alpha E)^{1/m}$ 为纵坐标、$E$ 为横坐标绘制 Tauc 图。对于具有间接跃迁特征的情况，取 $m=2$，对于具有直接跃迁特征的情况，取 $m=1/2$。将线性区外推至纵坐标为零，所得横轴截距即为 $E_g$。</p>
