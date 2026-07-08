// wwwroot/js/MheMainPress.js

function initMheMainPress() {
    const chartDom = document.getElementById('mheGauge');
    if (!chartDom) return;

    const myChart = echarts.init(chartDom);

    const option = {
        tooltip: {
            formatter: '{a} <br/>{b} : {c}%'
        },
        series: [{
            name: 'Press Status',
            type: 'gauge',
            startAngle: 200,
            endAngle: -20,
            radius: '80%',
            center: ['50%', '55%'],
            min: 0,
            max: 100,
            splitNumber: 5,

            axisLine: {
                lineStyle: {
                    width: 30,
                    color: [
                        [0.5, '#22c55e'],   // Xanh - Start
                        [1, '#ef4444']      // Đỏ - Stop
                    ]
                }
            },
            pointer: {
                show: true,
                length: '75%',
                width: 8,
                itemStyle: { color: '#ddd' }
            },
            axisTick: { show: false },
            axisLabel: { show: false },
            detail: {
                valueAnimation: true,
                formatter: '{value}%',
                fontSize: 32,
                fontWeight: 'bold',
                color: '#ffffff',
                offsetCenter: [0, '35%']
            },
            data: [{
                value: 50,
                name: 'START RATIO'
            }]
        }]
    };

    myChart.setOption(option);

    // Cho phép cập nhật sau này
    window.mheGaugeChart = myChart;
}

// Khởi tạo khi trang load
document.addEventListener('DOMContentLoaded', initMheMainPress);