"""Extract original paper figures and plot results reported in the supplied CV."""
from pathlib import Path
import shutil
import fitz
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "research"
OUT.mkdir(parents=True, exist_ok=True)
VIP = Path("/Users/zhenyuchen/Desktop/vip")

def figure(source, page, image, name):
    doc = fitz.open(VIP / source)
    p = doc[page - 1]
    rect = fitz.Rect(p.get_image_info()[image]["bbox"])
    p.get_pixmap(matrix=fitz.Matrix(2.5, 2.5), clip=rect).save(OUT / name)

figure("Final Report.pdf", 6, 0, "ventilation-scenarios.png")
figure("Final Report.pdf", 10, 0, "ventilation-velocity.png")
figure("Final Paper.pdf", 4, 0, "acoustics-model.png")
figure("Final Paper.pdf", 8, 0, "acoustics-results.png")
figure("Fomite Group Final Paper.pdf", 5, 0, "fomite-model.png")
figure("Fomite Group Final Paper.pdf", 6, 0, "fomite-followup.png")

plt.rcParams.update({"font.family": "DejaVu Sans", "font.size": 12,
                     "axes.spines.top": False, "axes.spines.right": False})
def chart(name, title, labels, values, ylabel, colors):
    fig, ax = plt.subplots(figsize=(8, 4.5), layout="constrained")
    fig.set_facecolor("#f8fcff")
    ax.set_facecolor("#f8fcff")
    bars = ax.bar(labels, values, color=colors, width=0.5)
    ax.bar_label(bars, labels=[f"{v:g}%" for v in values], padding=8)
    ax.set_ylim(0, 115)
    ax.set_ylabel(ylabel)
    ax.set_title(title, loc="left", pad=22, fontsize=15, weight="bold")
    ax.set_axisbelow(True)
    ax.grid(axis="y", alpha=0.16)
    fig.savefig(OUT / name, dpi=180)
    plt.close(fig)

chart("resnet-results.png", "ResNet-50 under PGD attack", ["Clean", "Under attack"],
      [91, 24], "Classification accuracy (%)", ["#2787a1", "#cc7da2"])
chart("bert-results.png", "BERT embedding poisoning", ["Baseline target", "Poisoned target", "Clean accuracy"],
      [49.19, 99.89, 91.59], "Rate (%)", ["#81999a", "#cc7da2", "#2787a1"])
chart("jailbreak-results.png", "Peak target-text reproduction", ["Llama-2", "Llama-3", "Qwen"],
      [76, 86, 98], "Reproduction rate (%)", ["#2787a1", "#68a58c", "#cc7da2"])
chart("mcq-results.png", "Finance textbook question evaluation", ["Computational", "Conceptual"],
      [35, 56], "Model accuracy (%)", ["#cc7da2", "#2787a1"])

shutil.copyfile(Path("/Users/zhenyuchen/Desktop/2026 phd申请/cv/Zhenyu Chen - Curriculum Vitae.pdf"),
                ROOT / "public" / "Zhenyu_Chen_CV_2026-11-30.pdf")
