---
layout: post
title: |
  用 NanoScript 实现激光直写——从轨迹编程到材料响应
math: true
---

最近，我参与了一个**激光直写**项目。项目的核心思路是使用可编程平台 **NanoScript**，在可控的几何形貌和工艺条件下设计并制备微尺度结构。

在这一过程中，NanoScript 除了绘图，还能将设计好的几何图形转化为明确的激光扫描轨迹，并指定激光功率、扫描速度、填充线间距、曝光剂量和直写顺序等关键工艺参数。

这些物理过程之间的关系可以概括为

$$
\text{NanoScript}
\rightarrow
\mathbf{r}_0(t), P, v, h
\rightarrow
D(\mathbf{r})
\rightarrow
T(\mathbf{r},t)
\rightarrow
\text{material response}.
$$

也就是说，脚本设定的运动方式控制着局部光能沉积，进而决定材料在热效应、光化学效应或两者共同作用下如何发生改性。

## 1）脚本设定的轨迹与局部光强

激光焦点沿预先编程的轨迹运动，其位置为

$$
\mathbf{r}_0(t)=\bigl(x(t),y(t),z(t)\bigr),
$$

瞬时扫描速度为

$$
v(t)=\left|\frac{d\mathbf{r}_0(t)}{dt}\right|.
$$

因此，当我们用 NanoScript 定义一条线、一个阵列或一幅复杂图案时，实际上就确定了焦点的运动路径和各个局部区域的曝光时长。

对于聚焦高斯光束，局部光强可近似表示为

$$
I(\mathbf{r},t)=
I_0
\exp\left[
-\frac{2|\mathbf{r}-\mathbf{r}_0(t)|^2}{w_0^2}
\right],
$$

其中，$I_0$ 为峰值光强，$w_0$ 为束腰半径。激光与材料的相互作用在移动焦点附近最强。

## 2）剂量控制中的功率、速度与间距耦合

对于一条扫描线，单位长度上的剂量可估算为

$$
D_{\mathrm{line}}\approx\frac{\eta P}{v},
$$

其中，$\eta$ 为有效吸收因子。

对于采用填充扫描的二维图案，单位面积上的剂量近似为

$$
D_{\mathrm{area}}\approx\frac{\eta P}{v h},
$$

其中，$h$ 为填充线间距。由此可以看出，调节 $P$、$v$ 和 $h$ 时需要统筹考虑。降低扫描速度、缩小线间距或提高激光功率，都会增加局部累积剂量。

## 3）热作用下的扩散使改性区域展宽

当材料改性主要由热效应驱动时，局部温度满足

$$
\rho C_p \frac{\partial T}{\partial t}
=
\nabla \cdot \left(k \nabla T\right)
+
Q(\mathbf{r},t),
$$

其中，热源项为

$$
Q(\mathbf{r},t)\approx\alpha_{\mathrm{abs}} I(\mathbf{r},t).
$$

可以通过下式估算热扩散长度。

$$
L_{\mathrm{th}}\approx\sqrt{4\alpha_{\mathrm{th}}\tau},
\qquad
\tau\approx\frac{w_0}{v}.
$$

因此，即使设计线宽很小，横向热扩散也可能使实际改性区域变宽。

## 4）双光子聚合（以 Nanoscribe 类系统为例）

在双光子聚合中，起主导作用的是非线性吸收。

$$
R_{2\mathrm{P}} \propto I^2.
$$

累积的双光子剂量为

$$
D_{2\mathrm{P}}(\mathbf{r}) \propto \int I^2(\mathbf{r},t)\,dt,
$$

只有满足以下条件，聚合反应才会发生。

$$
D_{2\mathrm{P}}(\mathbf{r}) \ge D_{\mathrm{th}}.
$$

这种阈值特性使聚合反应局限在焦点附近很小的体素内，从而实现高分辨率三维加工。

## 5）NanoScript 在实际加工中的作用

根据材料体系的不同，激光直写可能涉及光聚合、局部加热、结晶、缺陷重新分布、氧迁移或相变。在这些过程中，NanoScript 都通过对轨迹和工艺参数的编程控制，将**结构设计**与**激光和材料之间的实际相互作用**联系起来。

通过调整 $P$、$v$、$h$ 和直写顺序，我们可以重复性良好地制备线条图案、周期阵列、耦合单元及复杂的微尺度网络。

---

下面的图片展示了这种方法的一些实际加工结果。其中一个典型例子是结构精度很高的微型天坛模型。这样的结构乍看只是一个展示样品，却很适合用来评估加工能力，因为它同时包含曲面、悬空结构、锐利边缘、纤细立柱和多层次的高度变化。

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:16px;">
  <a href="/assets/assets/0244441.jpg" target="_blank"><img src="/assets/assets/0244441.jpg" alt="激光加工微结构 0244441" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244442.jpg" target="_blank"><img src="/assets/assets/0244442.jpg" alt="激光加工微结构 0244442" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244443.jpg" target="_blank"><img src="/assets/assets/0244443.jpg" alt="激光加工微结构 0244443" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244444.jpg" target="_blank"><img src="/assets/assets/0244444.jpg" alt="激光加工微结构 0244444" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244445.jpg" target="_blank"><img src="/assets/assets/0244445.jpg" alt="激光加工微结构 0244445" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244446.jpg" target="_blank"><img src="/assets/assets/0244446.jpg" alt="激光加工微结构 0244446" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244447.jpg" target="_blank"><img src="/assets/assets/0244447.jpg" alt="激光加工微结构 0244447" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244448.jpg" target="_blank"><img src="/assets/assets/0244448.jpg" alt="激光加工微结构 0244448" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244449.jpg" target="_blank"><img src="/assets/assets/0244449.jpg" alt="激光加工微结构 0244449" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244450.jpg" target="_blank"><img src="/assets/assets/0244450.jpg" alt="激光加工微结构 0244450" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244451.jpg" target="_blank"><img src="/assets/assets/0244451.jpg" alt="激光加工微结构 0244451" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244452.jpg" target="_blank"><img src="/assets/assets/0244452.jpg" alt="激光加工微结构 0244452" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/20260501135232_34_29.jpg" target="_blank"><img src="/assets/assets/20260501135232_34_29.jpg" alt="激光加工微结构 20260501135232_34_29" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/20260501135235_35_29.jpg" target="_blank"><img src="/assets/assets/20260501135235_35_29.jpg" alt="激光加工微结构 20260501135235_35_29" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
</div>

---

欢迎对激光直写、微尺度结构制备和功能材料感兴趣的研究人员及合作伙伴与我们开展合作。

我们的研究依托**吉森大学**的**第一实验物理研究所**和**材料研究中心**（ZfM）开展。
