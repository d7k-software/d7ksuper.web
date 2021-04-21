<template>
<!-- NOTIFICATIONS -->
<feather-icon icon="LinkIcon" class="cursor-pointer mt-1 sm:mr-6 mr-2" badge="" @click="contactUsPage" />
</template>

<script>
import VuePerfectScrollbar from 'vue-perfect-scrollbar'
import axios from "axios";
export default {
    components: {
        VuePerfectScrollbar
    },
    data() {
        return {
            settings: {
                maxScrollbarLength: 60,
                wheelSpeed: .60
            },
            selectedFirm: [],
            firmList: []
        }
    },
    mounted() {
        this.getUserData();
    },
    computed: {
        scrollbarTag() { return this.$store.getters.scrollbarTag }
    },
    methods: {
        getUserData() {
            this.selectedFirm = JSON.parse(localStorage.getItem("UserData"));
            this.firmList = this.selectedFirm.companies;
        },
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
        contactUsPage(){
            this.$router.push({
                    name: "system_contactUs",
                });
        },
        // Method for creating dummy notification time
        randomDate({ hr, min, sec }) {
            const date = new Date()

            if (hr) date.setHours(date.getHours() - hr)
            if (min) date.setMinutes(date.getMinutes() - min)
            if (sec) date.setSeconds(date.getSeconds() - sec)

            return date
        },
        getAuthentication() {
            return {
                headers: {
                    Authorization: "Bearer " + this.selectedFirm.firstToken,
                },
            };
        },
        changeFirm(firm) {
            console.log(firm);

            this.$vs.loading();
            const req = {
                companyId: firm.id,
            };
            this.popupActive = false;
            const apiUr = "https://dev-api.d7ksuper.com/api/v1/Account/SelectCompany";
            //const apiUr = "https://api.d7ksuper.com/api/v1/Account/SelectCompany";
            axios
                .post(
                    apiUr,
                    req,
                    this.getAuthentication()
                )
                .then(async (response) => {
                    localStorage.setItem("UserToken", response.data.data.jwToken);
                    var userData = {
                        email: response.data.data.email,
                        fullName: response.data.data.fullName,
                        id: response.data.data.id,
                        profileImgUrl: response.data.data.profileImgUrl,
                        title: response.data.data.title,
                        erpStaffNo: response.data.data.erpStaffNo,
                        erpUserName: response.data.data.erpUserName,
                        firmSelected: firm.id + " - " + firm.caption,
                        firstToken: this.selectedFirm.firstToken,
                        companies: this.firmList
                    };

                    console.log(userData);

                    localStorage.setItem("UserData", JSON.stringify(userData));

                    this.$vs.loading.close();
                    location.reload();
                })
                .catch((error) => {
                    this.errorMessage = error.message;
                    console.error("There was an error!", error);
                    this.$vs.loading.close();
                });

        }
    }
}
</script>
