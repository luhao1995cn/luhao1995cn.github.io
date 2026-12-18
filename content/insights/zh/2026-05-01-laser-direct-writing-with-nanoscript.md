---
layout: post
title: |
  用 NanoScript 实现激光直写——从轨迹编程到材料响应
math: true
---

最近，我参与了一个**激光直写**项目。我们用 **NanoScript** 编程控制激光扫描，在制备微结构时精确设定几何形状和加工条件。

从设计图形到实际加工，NanoScript 要将几何图形转换为激光扫描轨迹，同时设定激光功率、扫描速度、填充线间距、曝光剂量和直写顺序等关键参数。

从轨迹设定到材料响应，各环节之间的关系可概括为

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

脚本设定的扫描方式决定了光能在材料中的局部分布。材料随后可能在热效应、光化学效应或两者的共同作用下发生改性。

## 1）扫描轨迹与局部光强

激光焦点沿预设轨迹移动，其位置随时间变化，可写为

$$
\mathbf{r}_0(t)=\bigl(x(t),y(t),z(t)\bigr),
$$

瞬时扫描速度为

$$
v(t)=\left|\frac{d\mathbf{r}_0(t)}{dt}\right|.
$$

在 NanoScript 中设定线条、阵列或复杂图案的扫描轨迹和速度，也就确定了焦点的移动路径和各处的曝光时间。

对于聚焦高斯光束，局部光强可近似表示为

$$
I(\mathbf{r},t)=
I_0
\exp\left[
-\frac{2|\mathbf{r}-\mathbf{r}_0(t)|^2}{w_0^2}
\right],
$$

其中，$I_0$ 为峰值光强，$w_0$ 为束腰半径。激光与材料的相互作用在移动焦点附近最强。

## 2）激光功率、扫描速度与填充线间距如何共同决定剂量？

单次扫描时，单位长度上吸收的能量（线剂量）可估算为

$$
D_{\mathrm{line}}\approx\frac{\eta P}{v},
$$

其中，$\eta$ 为有效吸收因子。

对二维图案进行填充扫描时，单位面积上吸收的能量（面剂量）近似为

$$
D_{\mathrm{area}}\approx\frac{\eta P}{v h},
$$

其中，$h$ 为填充线间距。要控制局部累积剂量，需同时考虑激光功率 $P$、扫描速度 $v$ 和填充线间距 $h$。提高功率、降低扫描速度或缩小线间距，都会增加局部累积剂量。

## 3）热扩散对改性区域宽度的影响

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

热扩散长度可估算为

$$
L_{\mathrm{th}}\approx\sqrt{4\alpha_{\mathrm{th}}\tau},
\qquad
\tau\approx\frac{w_0}{v}.
$$

因此，即使设计线宽很小，横向热扩散也可能使实际改性区域超出设计范围。

## 4）双光子聚合（以 Nanoscribe 类系统为例）

双光子聚合主要依赖非线性吸收，其速率与光强的平方成正比。

$$
R_{2\mathrm{P}} \propto I^2.
$$

双光子累积剂量满足

$$
D_{2\mathrm{P}}(\mathbf{r}) \propto \int I^2(\mathbf{r},t)\,dt,
$$

只有当累积剂量达到阈值时，材料才会发生聚合。

$$
D_{2\mathrm{P}}(\mathbf{r}) \ge D_{\mathrm{th}}.
$$

利用这一阈值特性，可以把聚合反应限制在焦点附近的微小体积（体素）内，实现高分辨率三维加工。

## 5）NanoScript 在实际加工中的作用

不同材料在激光直写过程中可能发生光聚合、局部升温、结晶、缺陷再分布、氧迁移或相变。借助 NanoScript，我们可以根据**结构设计**编写扫描程序，通过调整轨迹和工艺参数控制**激光与材料的相互作用**。

合理设定 $P$、$v$、$h$ 和直写顺序后，即可制备线条图案、周期阵列、耦合单元和复杂的微尺度网络，且加工结果具有良好的重复性。

---

下图展示了激光直写制备的天坛模型。模型整体为毫米尺度，局部结构精细到微米尺度。屋面的曲面、悬空的屋檐、棱角、细柱以及各层之间的高度差，便于从不同角度检验三维加工的精度。

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:16px;">
  <a href="/assets/assets/0244441.jpg" target="_blank"><img src="/assets/assets/0244441.jpg" alt="天坛模型屋顶俯视图，屋脊从宝顶向四周呈放射状展开" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244442.jpg" target="_blank"><img src="/assets/assets/0244442.jpg" alt="宝顶俯视特写，可见同心环纹" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244443.jpg" target="_blank"><img src="/assets/assets/0244443.jpg" alt="俯视屋檐下方的台阶" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244444.jpg" target="_blank"><img src="/assets/assets/0244444.jpg" alt="模型边缘的台阶与圆柱俯视图" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244445.jpg" target="_blank"><img src="/assets/assets/0244445.jpg" alt="弧形台阶与屋檐的俯视图" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244446.jpg" target="_blank"><img src="/assets/assets/0244446.jpg" alt="从上方观察模型左侧的台阶和屋檐" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244447.jpg" target="_blank"><img src="/assets/assets/0244447.jpg" alt="两根立柱之间的栏杆俯视特写" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244448.jpg" target="_blank"><img src="/assets/assets/0244448.jpg" alt="斜上方观察屋顶和宝顶" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244449.jpg" target="_blank"><img src="/assets/assets/0244449.jpg" alt="模型的三层屋檐和支撑立柱" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244450.jpg" target="_blank"><img src="/assets/assets/0244450.jpg" alt="柱廊与台阶局部特写" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244451.jpg" target="_blank"><img src="/assets/assets/0244451.jpg" alt="正面的台阶及两侧栏杆" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/0244452.jpg" target="_blank"><img src="/assets/assets/0244452.jpg" alt="栏杆与立柱的连接细节" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/20260501135232_34_29.jpg" target="_blank"><img src="/assets/assets/20260501135232_34_29.jpg" alt="天坛模型与一枚 20 欧分硬币的大小对比" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
  <a href="/assets/assets/20260501135235_35_29.jpg" target="_blank"><img src="/assets/assets/20260501135235_35_29.jpg" alt="天坛模型正面全景及下方的倒影" style="width:100%;height:120px;object-fit:cover;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);"></a>
</div>

---

欢迎从事激光直写、微结构制备和功能材料研究的同行与我们交流合作。

这项研究在**吉森大学**的**第一实验物理研究所**和**材料研究中心**（ZfM）开展。
