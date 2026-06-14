export function applyChartToolbar(chartOptions) {
  if (!chartOptions.chart) {
    chartOptions.chart = {};
  }

  chartOptions.chart.toolbar = {
    show: true,
    tools: {
      download: true,
      selection: true,
      zoom: true,
      zoomin: true,
      zoomout: true,
      pan: true,
      reset: true,
    },
  };
}

export function placeListeleButton(vm) {
  const host = vm.$refs.listeleButtonHost;
  if (!host) {
    return;
  }

  const toolbar = vm.$el.querySelector(".apexcharts-toolbar");
  const wrapper = vm.$el.querySelector(".dinamic-chart-wrapper");

  if (toolbar) {
    if (host.parentElement !== toolbar) {
      toolbar.insertBefore(host, toolbar.firstChild);
    }
    host.classList.add("dinamic-chart-listele-host--inline");
    host.classList.remove("dinamic-chart-listele-host--fallback");
  } else if (wrapper) {
    if (host.parentElement !== wrapper) {
      wrapper.appendChild(host);
    }
    host.classList.remove("dinamic-chart-listele-host--inline");
    host.classList.add("dinamic-chart-listele-host--fallback");
  }

  host.classList.remove("dinamic-chart-listele-host--hidden");
}
