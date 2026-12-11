"""Generate the four golf research figures from the supplied aggregate results."""

import json
from pathlib import Path

import matplotlib as mpl
from matplotlib.figure import Figure
from matplotlib.ticker import PercentFormatter


ROOT = Path(__file__).resolve().parents[1]
SOURCE = Path(__file__).with_name("golf_figure_sources.json")
OUTPUT = ROOT / "assets" / "figures" / "regression-to-the-mean"

PAPER = "#fdfdfb"
INK = "#24292f"
MUTED = "#59616b"
NAVY = "#183957"
SLATE = "#526b7f"
RULE = "#dce0e3"
REFERENCE = "#67717a"
HYPOTHETICAL = "#904824"

mpl.rcParams.update({
    "font.family": "DejaVu Sans",
    "text.color": INK,
    "axes.labelcolor": MUTED,
    "axes.spines.top": False,
    "axes.spines.left": False,
    "axes.spines.right": False,
    "axes.edgecolor": RULE,
    "xtick.color": MUTED,
    "ytick.color": MUTED,
    "svg.hashsalt": "golf-regression-to-mean",
    "pdf.fonttype": 42,
})


def signed(value, places=4):
    return f"{value:+.{places}f}".replace("-", "−")


def chart(compact, height, title, subtitle=""):
    fig = Figure(figsize=(4.35 if compact else 6.5, height), facecolor=PAPER)
    title_size = 15 if compact else 18
    fig.text(.05, .97, title, va="top", fontsize=title_size, weight="bold", linespacing=1.15)
    if subtitle:
        leading = 1.18 * title_size * (title.count("\n") + 1)
        subtitle_top = .97 - (leading + 5) / (72 * height)
        fig.text(.05, subtitle_top, subtitle, va="top", fontsize=10.5, color=MUTED)
    return fig


def axes(fig, bounds):
    ax = fig.add_axes(bounds, facecolor=PAPER)
    ax.set_axisbelow(True)
    ax.tick_params(axis="both", which="both", length=0, labelsize=10.5, pad=5)
    return ax


def improvement(data, compact):
    threshold = data["threshold_strokes_below_baseline"]
    sample = f"{data['round_pairs']:,} development round pairs"
    condition = f"after a first round more than {threshold} strokes below"
    line_break = "\n" if compact else " "
    subtitle = f"{sample}\n{condition}{line_break}the historical putting average."
    fig = chart(compact, 3.45 if compact else 3.2, "Most second rounds improved", subtitle)
    ax = axes(fig, [.06, .21, .87, .47])
    ax.set(xlim=(0, 100), ylim=(-.05, 1.98), yticks=[])
    ax.set_xticks([0, 25, 50, 75, 100])
    ax.xaxis.set_major_formatter(PercentFormatter(100))
    ax.grid(axis="x", color=RULE, linewidth=.75)
    for y, label, value, color in [
        (1.35, "Improved on the first round", data["improved_percent"], SLATE),
        (.35, "Exceeded the historical average", data["exceeded_percent"], NAVY),
    ]:
        ax.barh(y, value, height=.33, color=color, zorder=2)
        ax.text(0, y + .22, label, va="bottom", weight="semibold", fontsize=11)
        ax.text(value - 2, y, f"{value:.2f}%", ha="right", va="center",
                color="white", weight="bold", fontsize=12)

    reference = data["composition_adjusted_reference_percent"]
    ax.vlines(reference, .13, .57, color=REFERENCE, lw=1.4, linestyles="dashed")
    ax.text(reference + 2.3, .35, f"{reference:.2f}% reference", va="center", fontsize=10, color=MUTED)
    fig.text(.05, .055, "Reference rate adjusts for the mix of golfers in the sample.", fontsize=9.5, color=MUTED)
    return fig


def forest_estimate(ax, row, y, color, marker="o", filled=True):
    estimate = row["coefficient"]
    lower, upper = row["ci"]
    ax.errorbar(estimate, y, xerr=[[estimate - lower], [upper - estimate]], fmt=marker,
                color=color, markerfacecolor=color if filled else PAPER, markeredgewidth=1.3,
                markersize=6, elinewidth=1.55, capsize=3, zorder=3)


def forest_axes(fig, bounds, limits, ticks, row_count):
    ax = axes(fig, bounds)
    ax.set(xlim=limits, ylim=(-.52, row_count - .48), yticks=[])
    ax.set_xticks(ticks, [signed(tick, 2) if tick else "0" for tick in ticks])
    ax.axvline(0, color=REFERENCE, linewidth=1.2, zorder=1)
    ax.grid(axis="x", color=RULE, linewidth=.7)
    ax.set_xlabel("Regression coefficient", fontsize=10.5, labelpad=7)
    return ax


def hypothesis_test(data, compact):
    title = "Development and holdout\nslopes were positive"
    fig = chart(compact, 4.1 if compact else 3.9, title, "Point estimates and 95% confidence intervals")
    periods = data["periods"]
    left = .35 if compact else .27
    ax = forest_axes(fig, [left, .27, .79 - left, .43], (-.05, .07),
                     [-.04, 0, .04] if compact else [-.04, -.02, 0, .02, .04, .06], len(periods))
    ax.axvspan(-.05, 0, color="#edf2f6", zorder=0)
    label_transform = ax.get_yaxis_transform()
    for y, row in zip(range(len(periods) - 1, -1, -1), periods):
        forest_estimate(ax, row, y, NAVY)
        ax.text(-.05, y + .11, row["name"], ha="right", va="bottom", transform=label_transform,
                fontsize=10.5 if compact else 11.5, weight="semibold")
        ax.text(-.05, y + .06, f"{row['years']}\n{row['round_pairs']:,} round pairs",
                ha="right", va="top", transform=label_transform, fontsize=9.5, color=MUTED)
        ax.text(1.05, y, signed(row["coefficient"]), va="center", transform=label_transform,
                fontsize=10.5 if compact else 11.5, weight="semibold")

    fig.text(.05, .038, "Negative slopes match the hypothesized direction.\n"
             "Near zero means little linear association.\n"
             "Positive slopes mean deviations tend to move together.", fontsize=9.5, color=MUTED)
    return fig


def category_comparison(data, compact):
    title = "Putting showed a relatively\nweak association between rounds"
    window = data["baseline_rounds"]
    subtitle = (f"Development estimates using {window}-round baselines\n"
                "Point estimates and 95% confidence intervals")
    fig = chart(compact, 4.65 if compact else 4.5, title, subtitle)
    rows = data["estimates"]
    left = .365 if compact else .28
    ax = forest_axes(fig, [left, .215, .79 - left, .49], (-.008, .125), [0, .04, .08, .12], len(rows))
    label_transform = ax.get_yaxis_transform()
    for y, row in zip(range(len(rows) - 1, -1, -1), rows):
        putting = row["name"] == "Putting"
        aggregate = row.get("aggregate", False)
        color = NAVY if putting else SLATE
        if putting:
            ax.axhspan(y - .39, y + .39, color="#edf2f6", zorder=0)
        forest_estimate(ax, row, y, color, "D" if aggregate else "o", filled=not aggregate)
        label_style = {"fontsize": 10.5 if compact else 11.5,
                       "weight": "bold" if putting else "normal", "color": NAVY if putting else INK}
        ax.text(-.05, y, row["name"], ha="right", va="center", transform=label_transform, **label_style)
        ax.text(1.05, y, signed(row["coefficient"]), va="center", transform=label_transform, **label_style)

    fig.text(.05, .055, "Hollow diamonds mark Tee to Green and Total.\n"
             "These aggregates combine other categories.", fontsize=9.5, color=MUTED)
    return fig


def hypothetical_panel(fig, data, compact):
    fig.text(.05, .851, "A. One hypothetical golfer", fontsize=12.5, weight="bold")
    true = data["true_ability"]
    estimated = data["estimated_average"]
    ax = axes(fig, [.08, .55, .83, .27])
    ax.set(xlim=(0, .55), ylim=(.2, 4.2), yticks=[], xticks=[])
    ax.spines["bottom"].set_visible(False)
    ax.vlines([estimated, true], .4, 3.69, colors=[HYPOTHETICAL, SLATE], linestyles="dashed", lw=1)
    estimate_label = ("Estimated\naverage " if compact else "Estimated average\n") + signed(estimated, 2)
    ax.text(estimated, 3.76, estimate_label, ha="left",
            va="bottom", color=HYPOTHETICAL, fontsize=10.5, weight="semibold")
    ax.text(true, 3.76, f"True ability\n{signed(true, 2)}", ha="left",
            va="bottom", color=SLATE, fontsize=10.5, weight="semibold")
    label_background = {"facecolor": PAPER, "edgecolor": "none", "pad": 0.8}
    for index, (performance, top) in enumerate(zip(data["performances"], [2.7, 1.19]), start=1):
        ax.text(performance, top + .52, f"Round {index}  {signed(performance, 2)} strokes",
                ha="right", va="bottom", fontsize=10, weight="semibold", bbox=label_background)
        for reference, color, y in [(true, SLATE, top), (estimated, HYPOTHETICAL, top - .55)]:
            ax.annotate("", xy=(performance, y), xytext=(reference, y),
                        arrowprops={"arrowstyle": "-|>", "color": color, "lw": 1.4,
                                    "shrinkA": 0, "shrinkB": 0, "mutation_scale": 10})
            ax.text((performance + reference) / 2, y + .08, signed(performance - reference, 2),
                    ha="center", va="bottom", color=color, fontsize=10.5, weight="semibold",
                    bbox=label_background)

    difference = true - estimated
    fig.text(.05, .535, f"Both deviations increase by {difference:.2f} strokes.",
             fontsize=10.5, color=HYPOTHETICAL, weight="semibold")


def baseline_investigation(data, compact):
    fig = chart(compact, 7.55 if compact else 7.25,
                "The relationship weakened with\nlonger historical baselines")
    hypothetical_panel(fig, data["hypothetical_golfer"], compact)
    fig.text(.05, .475, "B. Longer averaging windows", fontsize=12.5, weight="bold")
    fig.text(.05, .442, f"Same {data['round_pairs']:,} round pairs at every window.",
             fontsize=10.5, color=MUTED)
    windows = [row["window"] for row in data["estimates"]]
    estimates = [row["coefficient"] for row in data["estimates"]]

    ax = axes(fig, [.19 if compact else .14, .158, .73 if compact else .78, .245])
    ax.set(xlim=(windows[0] - 12, windows[-1] + 14), ylim=(0, .063))
    ax.set_xticks(windows)
    ax.set_yticks([0, .02, .04, .06], ["0", "0.02", "0.04", "0.06"])
    ax.set_xlabel("Historical rounds in the average", fontsize=10.5, labelpad=6)
    ax.set_ylabel("Regression coefficient", fontsize=10.5, labelpad=6)
    ax.grid(axis="y", color=RULE, linewidth=.75)
    ax.plot(windows, estimates, color=NAVY, lw=2, marker="o", markersize=5, zorder=3)
    for window, estimate in zip(windows, estimates):
        label_on_right = window in windows[:2]
        ax.annotate(signed(estimate), (window, estimate), xytext=(7, 5) if label_on_right else (0, 7),
                    textcoords="offset points", ha="left" if label_on_right else "center", va="bottom",
                    color=NAVY, fontsize=10.5, weight="semibold")

    theoretical_windows = range(windows[0], windows[-1] + 1)
    ax.plot(theoretical_windows, [1 / (n + 1) for n in theoretical_windows],
            color=REFERENCE, lw=1.35, linestyle="--")
    fig.text(.05, .025, "Dashed curve shows β = 1 / (n + 1) under stable ability\n"
             "and independent, identically distributed round errors.\n"
             "The shared estimate alone can produce a positive slope.", fontsize=9.5, color=MUTED)
    return fig


def main():
    data = json.loads(SOURCE.read_text(encoding="utf-8"))
    specs = [
        ("01-improvement-vs-overcorrection", "Most second rounds improved", improvement, "improvement"),
        ("02-hypothesis-test", "Development and holdout slopes were positive", hypothesis_test, "hypothesis_test"),
        ("03-category-comparison", "Putting showed a relatively weak association", category_comparison, "categories"),
        ("04-historical-baseline-investigation", "The relationship weakened with longer historical baselines",
         baseline_investigation, "baseline"),
    ]
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for filename, title, draw, key in specs:
        fig = draw(data[key], compact=False)
        fig.savefig(OUTPUT / f"{filename}.svg", metadata={"Title": title, "Date": None})
        fig.savefig(OUTPUT / f"{filename}.png", dpi=300,
                    metadata={"Title": title, "Software": "Matplotlib"})
        fig.savefig(OUTPUT / f"{filename}.pdf", metadata={"Title": title, "CreationDate": None})
        compact = draw(data[key], compact=True)
        compact.savefig(OUTPUT / f"{filename}-compact.svg", metadata={"Title": title, "Date": None})


if __name__ == "__main__":
    main()
