"""Plot the measured PolicyMind classification metrics for the academic site."""
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

fig, ax = plt.subplots(figsize=(7.2, 4.5), layout="constrained")
models = [("Llama baseline", [0.1699, 0.1674, 0.1686], "#85939b", "o"),
          ("GPT-3.5 baseline", [0.2111, 0.3415, 0.2301], "#b14c78", "s"),
          ("Adapted Llama", [0.6998, 0.5267, 0.6010], "#147b7d", "D")]
for name, values, color, marker in models:
    ax.plot(range(3), values, marker=marker, label=name, color=color, linewidth=2, markersize=7)
ax.set_xticks(range(3), ["Precision", "Recall", "F1"])
ax.set_ylim(0, 0.8)
ax.set_ylabel("Micro-averaged score")
ax.set_title("Policy classification", loc="left", fontweight="bold", pad=16)
ax.spines[["top", "right"]].set_visible(False)
ax.grid(axis="y", alpha=0.15)
ax.legend(frameon=False, loc="upper center", bbox_to_anchor=(0.5, -0.12), ncol=3, fontsize=9)
fig.savefig(Path(__file__).resolve().parents[1] / "public/research/policymind-metrics.png", dpi=180, facecolor="white")
