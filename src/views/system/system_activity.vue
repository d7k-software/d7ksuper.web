<template>
  <div>
    <div class="vx-col w-full">
      <!-- Sessions Table -->
      <vs-card style="z-index: 0 !important">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-4/12">
            <h3>
              <vs-icon icon="wifi" size="20px" color="warning"> </vs-icon>
              {{ onlineUsers }} Aktif Kullanıcı
            </h3>
          </div>
          <div class="vx-col w-full lg:w-6/12"></div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-button
              icon="icon-refresh-ccw"
              icon-pack="feather"
              color="primary"
              class="w-full"
              type="gradient"
              @click="getSessions"
            >
              Listele
            </vs-button>
          </div>
        </div>

        <vs-table
          :data="sessions"
          stripe
          pagination
          max-items="10"
          search
          style="z-index: 0 !important"
        >
          <template slot="thead">
            <vs-th>👤 Kullanıcı</vs-th>
            <vs-th>📧 Email</vs-th>
            <vs-th>📱 Cihaz</vs-th>
            <vs-th>🔗 Bağlantı</vs-th>
            <vs-th>⚡ İşlemler</vs-th>
          </template>

          <template slot-scope="{ data }">
            <vs-tr
              v-for="(item, index) in data"
              :key="index"
              :state="getRowState(item)"
            >
              <vs-td>
                <div class="flex items-center">
                  <vs-avatar
                    :text="
                      item.fullName
                        ? item.fullName.charAt(0).toUpperCase()
                        : item.userId.charAt(0).toUpperCase()
                    "
                    size="30px"
                    color="primary"
                    class="mr-2"
                  />
                  <div>
                    <p class="font-semibold">
                      {{ item.fullName || item.userId }}
                    </p>
                    <small class="text-gray-500">ID: {{ item.userId }}</small>
                  </div>
                </div>
              </vs-td>

              <vs-td>
                <div class="flex items-center">
                  <vs-icon
                    icon="mail"
                    size="16px"
                    color="primary"
                    class="mr-2"
                  ></vs-icon>
                  <span class="text-sm">
                    {{ item.email || "Email yok" }}
                  </span>
                </div>
              </vs-td>

              <vs-td>
                <vs-chip
                  :color="getDeviceColor(item.deviceId)"
                  class="font-semibold"
                >
                  <vs-icon icon="smartphone" size="16px" class="mr-1"></vs-icon>
                  {{ item.deviceId }}
                </vs-chip>
              </vs-td>

              <vs-td>
                <div class="flex items-center">
                  <vs-icon
                    icon="link"
                    size="16px"
                    color="success"
                    class="mr-2"
                  ></vs-icon>
                  <code class="text-sm">{{ item.connectionId }}</code>
                </div>
              </vs-td>

              <vs-td>
                <vs-button
                  size="small"
                  color="danger"
                  type="gradient"
                  @click="openKickDialog(item)"
                >
                  Oturumu Sonlandır
                </vs-button>
              </vs-td>
            </vs-tr>
          </template>
        </vs-table>
      </vs-card>
    </div>

    <vs-popup
      :active.sync="kickDialog.active"
      title="⚠️ Oturumu Sonlandır"
      color="warning"
      button-accept="gradient"
      button-cancel="flat"
    >
      <div class="p-6">
        <vs-alert color="warning" icon="alert-triangle" class="mb-4">
          <template #title> Dikkat! </template>
          Bu işlem kullanıcının oturumunu geçici olarak sonlandıracaktır.
        </vs-alert>

        <div class="mb-4">
          <h4 class="mb-2">👤 Kullanıcı Bilgileri</h4>
          <vs-card type="3" color="warning">
            <div class="flex items-center p-2">
              <vs-avatar
                :text="
                  kickDialog.session.fullName
                    ? kickDialog.session.fullName.charAt(0).toUpperCase()
                    : kickDialog.session.userId
                    ? kickDialog.session.userId.charAt(0).toUpperCase()
                    : ''
                "
                size="40px"
                color="warning"
                class="mr-3"
              />
              <div>
                <p class="font-semibold">
                  {{ kickDialog.session.fullName || kickDialog.session.userId }}
                </p>
                <small>
                  Email: {{ kickDialog.session.email || "Email yok" }}
                </small>
                <br />
                <small>Cihaz: {{ kickDialog.session.deviceId }}</small>
              </div>
            </div>
          </vs-card>
        </div>

        <div class="mb-4">
          <h4 class="mb-2">💬 Sonlandırma Mesajı</h4>
          <vs-textarea
            v-model="kickDialog.message"
            placeholder="Kullanıcıya gönderilecek sonlandırma mesajını yazın..."
            counter="200"
            :counter-danger.sync="counterDanger"
            height="100px"
          />
        </div>

        <div class="flex justify-end gap-3">
          <vs-button
            color="dark"
            type="border"
            @click="kickDialog.active = false"
          >
            İptal
          </vs-button>
          <vs-button color="danger" type="gradient" @click="confirmKick">
            Oturumu Sonlandır
          </vs-button>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
export default {
  name: "SessionPage",
  data() {
    return {
      sessions: [],
      kickDialog: {
        active: false,
        session: {},
        message: "",
      },
      counterDanger: false,
      kickedCount: 0,
    };
  },

  computed: {
    onlineUsers() {
      return this.sessions.filter((s) => s.connectionId).length;
    },
  },

  mounted() {
    this.getSessions();
  },

  methods: {
    async getSessions() {
      this.$vs.loading({
        color: "primary",
        type: "gradient",
      });
      try {
        const res = await this.$http.get("session");
        this.sessions = res.data;
        this.showNotification(
          "✅ Başarılı",
          "Oturumlar başarıyla listelendi.",
          "success"
        );
      } catch (err) {
        this.handleError(err, "Oturumlar alınamadı.");
      } finally {
        this.$vs.loading.close();
      }
    },

    getRowState(session) {
      // Mock logic for row states
      if (session.userId.includes("admin")) return "success";
      if (session.deviceId.includes("mobile")) return "warning";
      return null;
    },

    getDeviceColor(deviceId) {
      if (deviceId.includes("mobile")) return "warning";
      if (deviceId.includes("desktop")) return "primary";
      if (deviceId.includes("tablet")) return "success";
      return "dark";
    },

    openKickDialog(session) {
      this.kickDialog.session = { ...session };
      const userName = session.fullName || session.userId;

      this.kickDialog.message = `Sayın ${userName}, oturumunuz sistem yöneticisi tarafından sonlandırılmıştır. Tekrar giriş yapabilirsiniz.`;
      this.kickDialog.active = true;
    },

    async confirmKick() {
      if (!this.kickDialog.message.trim()) {
        this.showNotification("⚠️ Uyarı", "Lütfen bir mesaj girin.", "warning");
        return;
      }

      this.$vs.loading({
        color: "warning",
        type: "gradient",
      });
      try {
        await this.$http.post("session/kick", {
          userId: this.kickDialog.session.userId,
          deviceId: this.kickDialog.session.deviceId,
          message: this.kickDialog.message,
        });

        this.kickedCount++;
        const userName =
          this.kickDialog.session.fullName || this.kickDialog.session.userId;

        this.showNotification(
          "✅ Oturum Sonlandırıldı",
          `${userName} kullanıcısının oturumu başarıyla sonlandırıldı.`,
          "warning"
        );

        this.kickDialog.active = false;
        this.resetKickDialog();
        this.getSessions();
      } catch (err) {
        this.handleError(err, "Oturum sonlandırma işlemi başarısız.");
      } finally {
        this.$vs.loading.close();
      }
    },

    resetKickDialog() {
      this.kickDialog.session = {};
      this.kickDialog.message = "";
    },

    showNotification(title, text, color) {
      this.$vs.notify({
        title,
        text,
        color,
        position: "top-center",
        icon:
          color === "success"
            ? "check"
            : color === "warning"
            ? "warning"
            : "error",
      });
    },

    handleError(err, defaultMessage) {
      const errorMessage =
        (err.response && err.response.data && err.response.data.Message) ||
        defaultMessage;

      this.showNotification("❌ Hata", errorMessage, "danger");
    },
  },
};
</script>
<style>
.vs-table--tbody {
  z-index: 0 !important;
}
</style>
