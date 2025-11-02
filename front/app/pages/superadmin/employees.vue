<template>
    <div class="font-semibold text-[17px]">
        <span>Xodimlar</span>
        <div class="mt-2">
            <div class="flex justify-between items-center">
                <div class="flex gap-2">
                    <UButton @click="open = true" color="secondary" class="cursor-pointer p-2 dark:text-white">
                        <font-awesome-icon icon="fa-solid fa-plus" />
                    </UButton>
                    <UButton @click="refresh()" color="secondary" class="cursor-pointer p-2 dark:text-white">
                        <font-awesome-icon icon="fa-solid fa-arrows-rotate" />
                    </UButton>
                </div>

                <div class="flex gap-2">
                    <USelect placeholder="Bo'limni tanlang" :required="true" color="secondary"
                        v-model="departmentString" :items="DepartmentListSearch" class="w-[200px]" />
                    <UButton @click="searchButton" color="secondary" class="cursor-pointer dark:text-white">
                        <font-awesome-icon icon="fa-solid fa-magnifying-glass" />
                    </UButton>
                </div>
            </div>
            <div class="mt-2 flex md:justify-end justify-center">
                <UPagination :items-per-page="10" :total="count" v-model:page="page" active-color="secondary"
                    color="secondary" />

            </div>
        </div>
    </div>



    <div class="relative mt-4 overflow-x-auto shadow-md sm:rounded-lg">
        <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
            <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                    <th scope="col" class="px-6 py-3">
                        №
                    </th>
                    <th scope="col" class="px-6 py-3">
                        Xodim F.I.O
                    </th>
                    <th scope="col" class="px-6 py-3">
                        Bo'lim
                    </th>


                    <th scope="col" class="px-6 py-3">
                        Lavozimi
                    </th>
                    <th scope="col" class="px-6 py-3">
                        Yaratilgan vaqt
                    </th>

                    <th scope="col" class="px-6 py-3">
                        Status
                    </th>

                    <th scope="col" class="px-6 py-3">
                        Tahrir
                    </th>

                </tr>
            </thead>
            <tbody>
                <tr v-for="(value, index) in data" :key="value.id"
                    class="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 border-gray-200">
                    <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                        {{ ((index)) + 1 + ((page - 1) * 10) }}
                    </th>

                    <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                        {{ value.lastname }} {{ value.firstname }}
                    </th>

                    <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                        {{ value.department.name }}
                    </th>

                    <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                        {{ value.position }}
                    </th>


                    <td class="px-6 py-4">
                        {{ new Date(value.createdAt).toLocaleDateString() }} {{ new
                            Date(value.createdAt).toLocaleTimeString() }}
                    </td>
                    <td class="px-6 py-4">
                        <span v-if="value.status" class="text-green-600 font-semibold">Faol</span>
                        <span v-else class="text-red-600 font-semibold">Nofaol</span>
                    </td>
                    <td class="px-6 py-4">
                        <UButton class="cursor-pointer" color="secondary"><font-awesome-icon class="dark:text-white"
                                icon="fa-solid fa-pen" />
                        </UButton>
                    </td>

                </tr>
                <tr>
                    <td colspan="7" v-if="data.length == 0" class="text-center p-4 text-gray-500">
                       <span class="opacity-70 select-none font-semibold dark:text-white"> <font-awesome-icon class="text-red-700" icon="fa-solid fa-ban" /> Xodimlar mavjud                        emas</span>
                    </td>
                </tr>
            </tbody>
        </table>
        <div class="mt-2 flex justify-center mb-4">
            <UPagination :items-per-page="10" :total="count" v-model:page="page" active-color="secondary"
                color="secondary" />

        </div>
    </div>
    <UModal v-model:open="open" title="Yangi xodim qo'shish" description="Yangi xodim ma'lumotlarini kiriting.">


        <template #body>
            <form @submit.prevent="addEmployee">
                <div class="flex justify-between gap-3 mx-auto w-full">
                    <div>
                        <UFormField label="Ismi" help="" required>
                            <UInput v-model="new_user.firstname" minlength="3" maxlength="15" :required="true"
                                class="w-[200px]" color="secondary" placeholder="" />
                        </UFormField>
                    </div>
                    <div>
                        <UFormField label="Familiyasi" class="w-[99%]" help="" required>
                            <UInput v-model="new_user.lastname" minlength="3" maxlength="15" :required="true"
                                class="w-[200px]" color="secondary" placeholder="" />
                        </UFormField>
                    </div>
                </div>
                <div class="flex mt-3 justify-between gap-3 mx-auto w-full">
                    <div>
                        <UFormField label="Lavozimi" help="" required>
                            <UInput v-model="new_user.position" minlength="3" maxlength="15" :required="true"
                                class="w-[200px]" color="secondary" placeholder="" />
                        </UFormField>
                    </div>
                    <div>
                        <UFormField label="Bo'lim nomi" class="w-[99%]" help="" required>
                            <USelect :required="true" color="secondary" v-model="new_user.departmentUUID"
                                :items="DepartmentList" class="w-[200px]" />
                        </UFormField>
                    </div>

                </div>
                <div class="flex mt-3  justify-between gap-3 mx-auto w-full">
                    <div>
                        <UFormField label="Foydalanuvchi nomi" class="w-[99%]" help="" required>
                            <UInput v-model="new_user.username" minlength="3" maxlength="15" :required="true"
                                class="w-[200px]" color="secondary" placeholder="" />
                        </UFormField>
                    </div>
                    <div>
                        <UFormField label="Parol" help="" required>
                            <UInput v-model="new_user.password" minlength="3" maxlength="15" :required="true"
                                :type="show ? 'text' : 'password'" :ui="{ trailing: 'pe-1' }" class="w-[200px]"
                                color="secondary" placeholder="">
                                <template #trailing>
                                    <UButton color="neutral" variant="link" size="sm"
                                        :icon="show ? 'i-lucide-eye-off' : 'i-lucide-eye'"
                                        :aria-label="show ? 'Hide password' : 'Show password'" :aria-pressed="show"
                                        aria-controls="password" @click="show = !show" />
                                </template>
                            </UInput>
                        </UFormField>
                    </div>


                </div>
                <div class="flex mt-3 justify-end gap-3 mx-auto w-full">
                    <UButton :disabled="activeButton" type="submit" color="secondary"
                        class="cursor-pointer p-3 dark:text-white">
                        <font-awesome-icon icon="fa-solid fa-check" />
                    </UButton>
                </div>
            </form>
        </template>
    </UModal>
</template>
<script lang="ts" setup>

import type { SelectItem } from '@nuxt/ui'

definePageMeta({
    layout: 'superadmin',
    middleware: ['superadmin-m']
});

const toast = useToast();
interface IEmployee {
    id: string;
    firstname: string;
    lastname: string;
    department: {
        id: string;
        name: string;
        description: string;
    };
    position: string;
    createdAt: string;
    status: string;
}
interface IResponse {
    employees: IEmployee[];
    total: number;
    page: number;
    limit: number;
}
const router = useRouter();
const route = useRoute();

const departmentString = ref<string>(route.query.departmentid as string || ' ');
const page = ref<number>((route.query.page && parseInt(route.query.page as string) > 0) ? parseInt(route.query.page as string) : 1);
const limit = ref<number>(10);
const departmentid = ref<string>('');
const data = ref<IEmployee[]>([]);
const allPages = ref<number>(0);
const count = ref<number>(0);
const url = computed(() => {
    // This URL will re-calculate whenever page.value changes
    
    return `/employee/getAllEmployees?page=${page.value}${(departmentString.value.length > 0 && departmentString.value != " ") ? `&departmentUUID=${departmentString.value}` : ''}`;
});;


let { data: backend, error, refresh, status } = useApi(
    url
);

// @ts-ignore
watch(backend, (newVal: IResponse | null | undefined) => {
    data.value = [];
    if (newVal && newVal?.employees) {
        data.value = newVal.employees;
        allPages.value = backend.value?.allPages;
        count.value = backend.value?.count;
    }
});


// --------------------------Modal----------------------------
const open = ref(false);
interface IUser {
    firstname: string
    lastname: string
    position: string
    username: string
    password: string
    departmentUUID: string
}
const show = ref(false)
const activeButton = ref(false);


const new_user = ref<IUser>({
    firstname: '',
    lastname: '',
    position: '',
    username: '',
    password: '',
    departmentUUID: ''
})
const DepartmentList = ref<SelectItem[]>([

]);

const DepartmentListSearch = ref<SelectItem[]>([
    { label: "Barchasi", value: "" }
]);


const { data: departmentData, status: statusDepartment } = await useApi('/department/all',);

if (statusDepartment.value == 'success' && departmentData.value) {
    // @ts-ignore
    DepartmentList.value = departmentData.value[0]?.map((dept) => ({
        label: dept.name,
        value: dept.id
    })) || [];

    // @ts-ignore
    DepartmentListSearch.value = departmentData.value[0]?.map((dept) => ({
        label: dept.name,
        value: dept.id
    })) || [];
    DepartmentListSearch.value.unshift({ label: "Barchasi", value: " " });


}





const addEmployee = async () => {

    activeButton.value = true
    try {
        const { data: dt, status, statusText, headers } = await fetchApi('/employee/createEmployee', 'POST', new_user.value);
        if (status == 201) {
            toast.add({
                title: "Yangi ishchi qo'shildi",
                color: "primary"
            });
            open.value = false;

            refresh();
        }
        if (status == 409) {
            toast.add({
                title: `Bu foydalanuvchi ${new_user.value.username} ro'yxatdan o'tgan`,
                color: "warning"
            });
        }
    } catch (error) {
        console.log(error);
        toast.add({
            title: "KO'zda tutilmagan xatolik yuz berdi",
            color: "error"
        })

    }
    finally { activeButton.value = false }
};
watch(open, () => {
    new_user.value = {
        firstname: '',
        lastname: '',
        position: '',
        username: '',
        password: '',
        departmentUUID: ''
    }
});
// ----------------------------------Paginatsiya-----------------------------------------
watch(page, (oldval, newVal) => {
    router.replace({ path: '/superadmin/employees', query: { page: page.value.toString(), departmentid: departmentString.value } });
    refresh();
});



// ----------------------------------Search button-----------------------------------------

const searchButton = () => {
    page.value = 1;
    if (departmentString.value) {
        router.replace({ path: '/superadmin/employees', query: { departmentid: departmentString.value } });
    } else {
        router.replace({ path: '/superadmin/employees' });
    }
    refresh();

};
</script>