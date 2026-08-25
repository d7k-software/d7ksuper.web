const ADMIN_API_DISABLED_MESSAGE = "Admin API is disabled in this project.";

function disabledList() {
  return Promise.resolve([]);
}

function disabledItem() {
  return Promise.resolve(null);
}

export default {
  async get() {
    console.warn(ADMIN_API_DISABLED_MESSAGE);
    return disabledList();
  },
  async post() {
    console.warn(ADMIN_API_DISABLED_MESSAGE);
    return disabledItem();
  },
  async postData() {
    console.warn(ADMIN_API_DISABLED_MESSAGE);
    return disabledItem();
  },
  async getList() {
    console.warn(ADMIN_API_DISABLED_MESSAGE);
    return disabledList();
  },
};
