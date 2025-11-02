<template>
    <div class="w-full h-full flex justify-center items-center">
        <form @submit.prevent="Loginfunction"
            class="relative w-full md:h-auto md:p-4 md:pb-[60px] bg-gray-50  md:w-[500px] h-full shadow-lg flex justify-center items-center flex-col dark:bg-[var(--dark)]  md:rounded-md">


            <div class="mb-4 mt-4">
                <img class="w-[60px] h-[60px] rounded-[50%]" src="/img/logo.png" alt="">
            </div>
            <div class="w-[90%] mx-auto">
                <UInput minlength="3" maxlength="16" required v-model="login" color="secondary" class="w-full" highlight
                    placeholder="Login" />
            </div>

            <div class="w-[90%] mx-auto mt-[40px]">
                <UInput minlength="3" maxlength="16" required v-model="password" color="secondary" type="password"
                    class="w-full" highlight placeholder="Parol" />
            </div>

            <div class="w-[90%] mt-[40px]">
                <UButton type="submit" class="w-full pb-2  pt-2" :class="[!activeButton ? 'cursor-pointer' : '']"
                    :disabled="activeButton" color="secondary">
                    <div class="flex justify-center items-center w-full">
                        <font-awesome-icon v-if="!activeButton" class="text-white"
                            icon="fa-solid fa-right-to-bracket" />
                        <span v-else class="loader"></span>
                    </div>
                </UButton>

            </div>
            <div class="absolute cursor-pointer right-4 top-4">
                <Theme />
            </div>

        </form>

    </div>

</template>

<script setup lang="ts">
import { jwtDecode } from "jwt-decode"
import Theme from "~/components/theme.vue";
import { useAuth } from "~/store/store";

const auth = useAuth();

const config = useRuntimeConfig();
const { api } = config.public;
const toast = useToast();


const login = ref<string>('');
const password = ref<string>('');
const activeButton = ref<boolean>(false);
const AccessTokenCookie = useCookie('AccessToken', {
    sameSite: 'strict',
    maxAge: 15 * 60 * 300,

});

const RefreshTokenCookie = useCookie('RefreshToken', {
    sameSite: "strict",
    // readonly: true,

    maxAge: 60 * 60
});

interface Iresponse {
    tokens: {
        refreshToken: string,
        accessToken: string
    },
}


const Loginfunction = async () => {
    activeButton.value = true;
    const obj = {
        login: login.value,
        password: password.value
    }
    login.value = '';
    password.value = '';
    try {
        const { data, error, status } = await useFetch<Iresponse>(`${api}/auth/login`, {
            method: "post",
            body: JSON.stringify(obj),
            onResponse({ response }) {
                if (response.status == 401) {
                    toast.add({
                        title: "Xatolik status 401",
                        description: "Login yoki parol xato",
                        color: "error",
                    })
                }
            }
        });
        if (data.value) {
            const { refreshToken, accessToken } = data.value?.tokens;
            const decode = jwtDecode<any>(accessToken);
            const role = decode?.role;

            auth.setRole(role)
            AccessTokenCookie.value = accessToken;
            RefreshTokenCookie.value = refreshToken;
            if (role === 'superadmin') {
                await navigateTo('/superadmin')
            }
        }
    } catch (error) {
        console.log(error)
    }
    finally {
        activeButton.value = false;
    }
}


</script>
