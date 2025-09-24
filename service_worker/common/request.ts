import { createAlova } from "alova";
import { createClientTokenAuthentication } from "alova/client";
import adapterFetch from "alova/fetch";
import { Chrome } from "../chrome";

const { onAuthRequired } = createClientTokenAuthentication({
  assignToken: async (method) => {
    const token = await Chrome.local.get("token");
    method.config.headers.Authorization = `Bearer ${token}`;
  },
  logout() {
    Chrome.local.remove("token");
  },
});

const request = createAlova({
  beforeRequest: () => {},
  requestAdapter: adapterFetch(),
  responded: (response) => response.json(),
});

export default request;
