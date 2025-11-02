<template>
    <div class="w-screen bg-gray-300 dark:bg-transparent h-screen">
        <div class="w-full relative flex flex-col md:flex-row bg-white dark:bg-transparent h-full">

            <div
                :class="['fixed md:relative md:left-0 top-0 z-[501] h-screen bg-white dark:bg-[var(--darkbg)] border-r border-r-[#e5e5e5] dark:border-r-[#02083b]  shadow-md duration-200 min-w-[250px]', showMenu ? ' z-50 left-0' : 'w-0 left-[-250px] overflow-hidden']">
                <div class="h-full w-full overflow-y-auto">
                    <div
                        class="ps-4 gap-4 sticky  top-0 pe-4 h-[68px] flex justify-center items-center border-b border-b-[#e5e5e5] dark:border-b-[var(--dark-border)] dark:bg-[#02080c]">
                        <img class="w-[45px]" src="/img/logo.png" alt=""></img>
                        <span class="roboto-uniquifier leading-2">Attendance </span>
                    </div>
                    <div class="mt-[60px]"></div>
                    <div v-for="(item, index) in menu" :key="index" class="font-thin  w-[90%] mx-auto">
                        <span class="text-[#999999] select-none text-[16px]">{{ item.name }}</span>

                        <NuxtLink active-class="bg-[#f0f0f0] dark:bg-[var(--dark)]"
                            v-for="(value, index) in item.children" :key="index" :to="value.link"
                            class="w-[90%] gap-3 flex mt-2 pt-2 pb-2 ps-5 items-center rounded-md cursor-pointer hover:bg-[#f0f0f0] dark:hover:bg-[var(--dark)]">
                            <font-awesome-icon :icon="value.icon" />
                            <span class="font-normal select-none">
                                {{ value.title }}
                            </span>
                        </NuxtLink>
                    </div>

                </div>
            </div>
            <div v-if="showMenu" @click="showMenu = false"
                class="w-screen h-screen overflow-none fixed backdrop-blur-sm z-500 flex items-center justify-center ">

            </div>


            <div class="flex flex-col">
                <nav
                    class="h-[68px] shadow-md justify-between ps-2 pe-2 border-b flex items-center bg-white w-full border-b-[#e5e5e5] dark:bg-[var(--darkbg)] dark:border-b-[var(--dark-border)]">
                    <div class="text-gray-700">
                        <span class="md:hidden"><font-awesome-icon @click="showMenu = true"
                                class="text-[16px]  dark:text-white" icon="fa-solid fa-bars" /></span>
                    </div>

                    <div class="flex items-center gap-4">
                        <Theme />


                        <UPopover mode="click">
                            <img :src="config.public.url + auth.userData.profileImg"
                                class="w-[45px] cursor-pointer rounded-full" alt="Profile Img">

                            <template #content>
                                <div
                                    class="min-w-[200px] bg-white dark:bg-[var(--dark)] rounded-md shadow-md flex flex-col gap-2">
                                    <div
                                        class="flex flex-col border-b pb-2 border-b-[#e5e5e5] dark:border-b-[var(--dark-border)]">
                                        <div class="flex items-center gap-2 ps-2">
                                            <img :src="config.public.url + auth.userData.profileImg"
                                                class="w-[45px] rounded-full" alt="">
                                            <div class="flex flex-col p-2">
                                                <span class="font-semibold text-[16px]">{{ auth.userData.lastname }}
                                                    {{ auth.userData.firstname }}</span>
                                                <span class="text-[14px] text-[#999999] text-center">{{
                                                    auth.userData.position }}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <NuxtLink to="/"
                                        class="w-full pt-2 pb-2 ps-2 cursor-pointer hover:bg-gray-200 dark:hover:bg-[var(--dark-hover)]">
                                        <font-awesome-icon icon="fa-solid fa-user-tie" /> Profile
                                    </NuxtLink>
                                    <NuxtLink to="/"
                                        class="w-full pt-2 pb-2 ps-2 cursor-pointer hover:bg-gray-200 dark:hover:bg-[var(--dark-hover)]">
                                        <font-awesome-icon icon="fa-solid fa-user-gear" /> Sozlamalar
                                    </NuxtLink>

                                    <div @click="signOut();"
                                        class="w-full pt-2 pb-2 ps-2 cursor-pointer text-red-600 hover:bg-red-200 dark:hover:bg-[var(--dark-hover)]">
                                        <font-awesome-icon icon="fa-solid fa-arrow-right-from-bracket" /> Tizimdan
                                        chiqish
                                    </div>
                                </div>
                            </template>
                        </UPopover>

                    </div>
                </nav>

                <div v-if="!false"
                    class="w-full dark:bg-black h-[calc(100vh-68px)] md:w-[calc(100vw-250px)] ps-2 pe-2 overflow-y-auto">
                    <slot />

                </div>

            </div>

        </div>


    </div>
</template>
<script setup lang="ts">
import { useAuth } from '~/store/store';

const colorMode = useColorMode();
console.log(colorMode.preference);
const config = useRuntimeConfig();
const showMenu = ref<boolean>(false)
const auth = useAuth();
try {
    const { data, error, status } = await useApi('/user/profile');
    console.log(data.value)
    // @ts-ignore
    auth.setUserData(data.value);
    console.log("Userdata", auth.userData)
} catch (error) {
    console.log(error)
};


interface IMenuItems {
    name: string;
    id: number;
    children?: {        // This should be an array of objects, not an array of arrays
        title: string;
        link: string;
        icon: string;
    }[];               // <-- array of objects, not an array of arrays
}

const menu: IMenuItems[] = [
    {
        name: 'Dashboards',
        id: 1,
        children: [
            {
                title: 'Menu',
                link: '/superadmin',
                icon: 'fa-solid fa-house'
            }
        ]
    },
    {
        name: 'Bo`lim',
        id: 2,
        children: [
            {
                title: 'Bo`limlar',
                link: '/superadmin/department',
                icon: 'fa-solid fa-users'
            },
            {
                title: 'Ishchi',
                link: '/superadmin/employees',
                icon: 'fa-solid fa-user-group'
            },
            {
                title: 'Departments',
                link: '/superadmin/departments',
                icon: 'fa-solid fa-building'
            },
            {
                title: 'Positions',
                link: '/superadmin/positions',
                icon: 'fa-solid fa-briefcase'
            },
            {
                title: 'Davomat',
                link: '/superadmin/attendance',
                icon: 'fa-solid fa-clock'
            }
        ]
    },
    {
        name: 'Settings',
        id: 3,
        children: [
            {
                title: 'Profile',
                link: '/superadmin/profile',
                icon: 'fa-solid fa-user'
            },
            {
                title: 'Company',
                link: '/superadmin/company',
                icon: 'fa-solid fa-building-flag'
            },
            {
                title: 'Account',
                link: '/superadmin/account',
                icon: 'fa-solid fa-gear'
            }
        ]
    }
];


const signOut = async () => {
    console.log("Tizimdan chiqish");
    const RefreshToken = useCookie('RefreshToken');
    console.log("RefreshToken", RefreshToken.value);
    try {
        const { data, error, status } = await useApi('/auth/signout', 'post', { token: RefreshToken.value });
        if (!error.value) {
            console.log("Signed out successfully", data.value);
            const auth = useAuth();
            auth.setUserData({
                id: '',
                username: '',
                role: '',
                profileImg: '',
                firstname: '',
                lastname: '',
                position: '',
                department: '',
                departmentDescription: '',
                departmentId: ''
            });
            useCookie('AccessToken').value = null;
            useCookie('RefreshToken').value = null;
            await navigateTo('/login');
        } else {
            console.log("Error signing out", error.value);
        }
    } catch (error) {
        console.log(error)
    }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap');

.roboto-uniquifier {
    font-family: "Roboto", sans-serif;
    font-optical-sizing: auto;
    font-weight: 600;
    font-style: normal;
    font-variation-settings: "wdth" 100;
}
</style>
