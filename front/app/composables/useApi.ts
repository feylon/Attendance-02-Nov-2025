import type { Ref } from 'vue'

enum useApiMethod {
  GET = 'get',
  POST = 'post',
  PUT = 'put',
  DELETE = 'delete'
}

const AccessTokenUpdate = async (token: string) => {
  const config = useRuntimeConfig();
  const { api } = config.public;
  const { data, error } = await useFetch(`${api}/refreshtoken/update`, {
    method: "post",
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',

    },
    body: { RefreshToken: token },
    onResponse({ response }) {
      // if (response.status === 401) {
      useCookie('AccessToken').value = null;
      useCookie('RefreshToken').value = null;
      navigateTo('/login');
      // }
    }
  },

  );
  console.log(data.value);
  const { accessToken, refreshToken } = data.value as { accessToken: string, refreshToken: string };
  useCookie('AccessToken').value = accessToken;
  useCookie('RefreshToken').value = refreshToken;
  return true;
}


export const useApi = (
  path: string | Ref<string>,
  method: string | useApiMethod = useApiMethod.GET,
  body: any = null,

) => {
  console.log("+++",path)
  const config = useRuntimeConfig();
  const { api } = config.public;
  const token = useCookie('AccessToken');
  const refreshCookie = useCookie('RefreshToken').value as string;

  const headers: any = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'Authorization': `Bearer ${token.value}`
  };

  return useFetch(() => `${api}${unref(path)}`, {
    method: method as useApiMethod,
    headers,
    body,
    key: crypto.randomUUID(),
    cache: 'reload',
    // lazy: false,
    // server: false,
    async onResponse({ response }) {
      if (response.status === 401) {
        navigateTo('/login');
      }
    }
  });
};
