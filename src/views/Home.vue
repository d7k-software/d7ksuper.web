<template>
<div id="dashboard-analytics">
    <div class="vx-row">

        <!-- CARD 1: CONGRATS -->
        <div class="vx-col w-full lg:w-1/1 mb-base">
            <vx-card slot="no-body" class="text-center bg-primary-gradient greet-user">
                <img src="@/assets/images/elements/decore-left.png" class="decore-left" alt="Decore Left" width="200">
                <img src="@/assets/images/elements/decore-right.png" class="decore-right" alt="Decore Right" width="175">
                <feather-icon icon="AwardIcon" class="p-6 mb-8 bg-primary inline-flex rounded-full text-white shadow" svgClasses="h-8 w-8"></feather-icon>
                <h1 class="mb-6 text-white">HoşGeldin {{ checkpointReward.userName }},</h1>
                <p class="xl:w-3/4 lg:w-4/5 md:w-2/3 w-4/5 mx-auto text-white">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Labore atque quisquam, delectus voluptatem aspernatur repellendus illo corporis maiores error impedit a, at eos eveniet natus enim adipisci minus ullam minima. Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda voluptatem porro reiciendis, dolore omnis provident iure id architecto perferendis odio fuga iste ipsa libero qui impedit, similique sapiente accusantium esse? Lorem, ipsum dolor sit amet consectetur adipisicing elit. Maxime architecto ad vel quis veritatis. Aliquid ipsam laboriosam mollitia sint illum eius alias aperiam, fugiat, assumenda cupiditate, dolorum voluptatibus quasi natus?</p>
            </vx-card>
        </div>
    </div>
</div>
</template>

<script>
import VueApexCharts from 'vue-apexcharts'
import StatisticsCardLine from '@/components/statistics-cards/StatisticsCardLine.vue'
import analyticsData from './ui-elements/card/analyticsData.js'
import ChangeTimeDurationDropdown from '@/components/ChangeTimeDurationDropdown.vue'
import VxTimeline from '@/components/timeline/VxTimeline'

export default {
    data() {
        return {
            checkpointReward: {},
            orderReport: {},
            orders: {}
        }
    },
    components: {
        VueApexCharts,
        StatisticsCardLine,
        ChangeTimeDurationDropdown,
        VxTimeline
    },
    created() {
        var user = JSON.parse(localStorage.getItem("UserData"));
        this.checkpointReward.userName = user.fullName;
        this.checkpointReward.progress = 80;
    }
}
</script>

<style lang="scss">
/*! rtl:begin:ignore */
#dashboard-analytics {
    .greet-user {
        position: relative;

        .decore-left {
            position: absolute;
            left: 0;
            top: 0;
        }

        .decore-right {
            position: absolute;
            right: 0;
            top: 0;
        }
    }

    @media(max-width: 576px) {

        .decore-left,
        .decore-right {
            width: 140px;
        }
    }
}

/*! rtl:end:ignore */
</style>
