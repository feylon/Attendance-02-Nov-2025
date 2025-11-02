interface IfetchApi<T = any> {
    data: T,
    status: number,
    statusText: string,
    headers: any
}

const methodLT: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'POST';
export const fetchApi = async function <T = any>(
  path: string,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' = methodLT,
  body: any = null
): Promise<IfetchApi<T>> {
  const config = useRuntimeConfig();
  const { api } = config.public;
  const token = useCookie('AccessToken');
  const header: any = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'Authorization': `Bearer ${token.value}`
  }

  try {
    const response = await $fetch.raw<T>(`${api}${path}`, {
      method,
      headers: header,
      body,
      cache: 'no-cache',
      ignoreResponseError: true
    });

    const { _data, status, statusText, headers } = response;
    if (status === 401) {
      navigateTo('/login');
    }

    return {
      data: (_data ?? null) as T,
      status,
      headers,
      statusText
    }
  } catch (error) {
    console.error(error);

    // ❌ hozirgi kodda undefined qaytariladi
    // ✅ yaxshiroq variant:
    throw error; // yoki
    // return { data: null as any, status: 500, statusText: 'Error', headers: {} }
  }
}
