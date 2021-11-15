<template>
<!-- NOTIFICATIONS -->
<vs-dropdown vs-custom-content vs-trigger-click class="cursor-pointer">
    <feather-icon icon="BellIcon" class="cursor-pointer mt-1 sm:mr-6 mr-2" :badge="unreadNotifications.filter(x=>x.isVisited==false).length" />

    <vs-dropdown-menu class="notification-dropdown dropdown-custom vx-navbar-dropdown">

        <div class="notification-top text-center p-5 bg-primary text-white">
            <h3 class="text-white">{{ unreadNotifications.filter(x=>x.isVisited==false).length }} Yeni</h3>
            <p class="opacity-75">Sistem Bildirimi</p>
        </div>

        <component :is="scrollbarTag" ref="mainSidebarPs" class="scroll-area--nofications-dropdown p-0 mb-10" :settings="settings" :key="$vs.rtl">
            <ul class="bordered-items">
                <li v-for="ntf in unreadNotifications" :key="ntf.index" class="flex justify-between px-4 py-4 notification cursor-pointer">
                    <div class="flex items-start">
                        <feather-icon :icon="ntf.icon" :svgClasses="[`text-${ntf.category}`, 'stroke-current mr-1 h-6 w-6']"></feather-icon>
                        <div class="mx-2">
                            <span class="font-medium block notification-title" :class="[`text-${ntf.category}`]">{{ ntf.title }}</span>
                            <small>{{ ntf.msg }}</small>
                        </div>
                    </div>
                    <small class="mt-1 whitespace-no-wrap">{{ elapsedTime(ntf.time) }}</small>
                </li>
            </ul>
        </component>

        <div class="
        checkout-footer
        fixed
        bottom-0
        rounded-b-lg
        text-primary
        w-full
        p-2
        font-semibold
        text-center
        border
        border-b-0
        border-l-0
        border-r-0
        border-solid
        d-theme-border-grey-light
        cursor-pointer">
            <!-- <span>Tüm Bildirimleri Görüntüle</span> -->
        </div>
    </vs-dropdown-menu>
</vs-dropdown>
</template>

<script>
import VuePerfectScrollbar from 'vue-perfect-scrollbar'
import * as firebase from "firebase/app";
import "firebase/messaging";
export default {
    components: {
        VuePerfectScrollbar
    },
    data() {
        return {
            messaging: firebase.messaging(),
            unreadNotifications: [
                // {
                //   index    : 0,
                //   title    : 'Test Mesajı',
                //   msg      : 'Test Bildirim Mesajı',
                //   icon     : 'MessageSquareIcon',
                //   time     : this.randomDate({sec: 10}),
                //   category : 'primary'
                // },
                // { index    : 1,
                //   title    : 'Test Siparişi',
                //   msg      : 'Test Sipariş Bildirimi',
                //   icon     : 'PackageIcon',
                //   time     : this.randomDate({sec: 40}),
                //   category : 'success'
                // },
                // { index    : 2,
                //   title    : 'Test Ödeme Hatası!',
                //   msg      : 'Test Hatalı Ödeme Bildirimi',
                //   icon     : 'AlertOctagonIcon',
                //   time     : this.randomDate({min: 1}),
                //   category : 'danger'
                // },
                // {
                //   index    : 3,
                //   title    : 'Test Mesajı',
                //   msg      : 'Test Bildirim Mesajı',
                //   icon     : 'MessageSquareIcon',
                //   time     : this.randomDate({hr: 2}),
                //   category : 'primary'
                // },
                // { index    : 4,
                //   title    : 'Test Kargo Hatırlatma',
                //   msg      : 'Test Kargo Hatırlatma Bildirimi',
                //   icon     : 'CalendarIcon',
                //   time     : this.randomDate({hr: 10}),
                //   category : 'warning'
                // }
            ],
            settings: {
                maxScrollbarLength: 60,
                wheelSpeed: .60
            }
        }
    },
    computed: {
        scrollbarTag() { return this.$store.getters.scrollbarTag },
    },
    methods: {
        elapsedTime(startTime) {
            const x = new Date(startTime)
            const now = new Date()
            let timeDiff = now - x
            timeDiff /= 1000

            const seconds = Math.round(timeDiff)
            timeDiff = Math.floor(timeDiff / 60)

            const minutes = Math.round(timeDiff % 60)
            timeDiff = Math.floor(timeDiff / 60)

            const hours = Math.round(timeDiff % 24)
            timeDiff = Math.floor(timeDiff / 24)

            const days = Math.round(timeDiff % 365)
            timeDiff = Math.floor(timeDiff / 365)

            const years = timeDiff

            if (years > 0) {
                return `${years + (years > 1 ? ' Yıl ' : ' Yıl ')}önce`
            } else if (days > 0) {
                return `${days + (days > 1 ? ' Gün ' : ' Gün ')}önce`
            } else if (hours > 0) {
                return `${hours + (hours > 1 ? ' Saat ' : ' Saat ')}önce`
            } else if (minutes > 0) {
                return `${minutes + (minutes > 1 ? ' Dakika ' : ' Dakika ')}önce`
            } else if (seconds > 0) {
                return seconds + (seconds > 1 ? ' Saniye önce' : 'şimdi')
            }

            return 'şimdi'
        },
        // Method for creating dummy notification time
        randomDate({ hr, min, sec }) {
            const date = new Date()

            if (hr) date.setHours(date.getHours() - hr)
            if (min) date.setMinutes(date.getMinutes() - min)
            if (sec) date.setSeconds(date.getSeconds() - sec)

            return date
        },
        getNotification() {
            this.unreadNotifications = [];
            this.$http.get('v1/Notify/GetNotifications').then(x => {
                var notifi = x.data.data;
                var index = 0;
                notifi.forEach(noti => {
                    index++;
                    this.unreadNotifications.push({
                        index: index,
                        title: noti.title,
                        msg: noti.description,
                        icon: 'CalendarIcon',
                        time: noti.created,
                        category: 'info',
                        isVisited: true
                    });
                });
                //console.log(x.data.data);
            });
        }
    },
    created() {
        this.getNotification();
        try {
            this.messaging.onMessage((payload) => {
                var notification = payload.notification;
                this.$vs.notify({
                    time: 4000,
                    title: notification.title,
                    text: notification.body,
                    color: "success",
                    position: "top-right",
                    icon: 'mail'
                });
                this.unreadNotifications.push({
                    index: 0,
                    title: notification.title,
                    msg: notification.body,
                    icon: 'CalendarIcon',
                    time: new Date(),
                    category: 'info',
                    isVisited: false
                });
            });
        } catch (e) {
            console.log(e);
        }
    }
}
</script>
