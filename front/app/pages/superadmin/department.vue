<template>
    <div class="font-semibold text-[17px]">
        <span>Bo'limlar</span>
        <div class="mt-2">
            <div class="flex justify-between items-center">
                <div class="flex gap-2">
                    <UButton color="secondary" @click="adderModal = true" class="cursor-pointer p-2 dark:text-white">
                        <font-awesome-icon icon="fa-solid fa-plus" />
                    </UButton>
                    <UButton @click="refresh()" color="secondary" class="cursor-pointer p-2 dark:text-white"><font-awesome-icon
                            icon="fa-solid fa-arrows-rotate" /></UButton>
                </div>

                <div class="flex gap-2">
                    <input type="text" placeholder="Qidirish..."
                        class="border border-gray-300 dark:border-[var(--dark-border)] dark:text-white rounded-md ps-2 pe-2 h-[35px] bg-white dark:bg-[var(--dark)] text-[15px] focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    <UButton color="secondary" class="cursor-pointer dark:text-white"><font-awesome-icon
                            icon="fa-solid fa-magnifying-glass" /></UButton>
                </div>
            </div>
        </div>
    </div>


    <div class="mt-4">


        <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
            <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                    <tr>
                        <th scope="col" class="px-6 py-3">
                            №
                        </th>
                        <th scope="col" class="px-6 py-3">
                            Nomi
                        </th>
                        <th scope="col" class="px-6 py-3">
                            Ma'lumot
                        </th>


                        <th scope="col" class="px-6 py-3">
                            Tahrir
                        </th>

                    </tr>
                </thead>


                <tbody v-if="status === 'pending'">
                    <tr
                        class="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 border-gray-200">
                        <td colspan="4" class="px-6 py-4 text-center">
                            <div class="loading"></div>
                        </td>
                    </tr>
                </tbody>

                <tbody v-if="status === 'success' && data && data[0] && data[0].length > 0">
                    <tr v-for="(value, index) in data[0]" :key="value.id"
                        class="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 border-gray-200">
                        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                            {{ index + 1 }}
                        </th>
                        <td class="px-6 py-4">
                            {{ value.name }}
                        </td>
                        <td class="px-6 py-4">
                            {{ value.description }}
                        </td>
                        <td class="px-6 py-4">
                            <UButton class="cursor-pointer"
                                @click="editorModal = true; editDepartment.name = value.name; editDepartment.description = value.description; editID = value.id;"
                                color="secondary"><font-awesome-icon class="dark:text-white" icon="fa-solid fa-pen" /></UButton>
                        </td>

                    </tr>


                </tbody>

                <tbody v-else>
                    <tr
                        class="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 border-gray-200">
                        <td colspan="4" class="px-6 py-4 text-center">
                            Ma'lumot mavjud emas
                        </td>
                    </tr>
                </tbody>



            </table>
        </div>

    </div>
    <UModal v-model:open="adderModal" title="Yangi bo'lim qo'shish">

        <template #body>
            <form @submit.prevent="addNewDepartment">
                <UInput minlength="3" :required="true" maxlength="100" v-model="newDepartment.name" type="text"
                    class="w-[75%] mx-auto block" color="secondary" placeholder="Bo'lim nomi" />
                <div class="mt-4 w-full">
                    <UTextarea resize="false" minlength="3" :required="true" maxlength="100"
                        v-model="newDepartment.description" class="w-[75%] mx-auto block" color="secondary"
                        placeholder="Bo'lim haqida ma'lumot" />
                    <div class="mt-4 w-full flex justify-end">
                        <!-- <UButton color="neutral" class="cursor-pointer "><font-awesome-icon icon="fa-solid fa-xmark" /></UButton> -->
                        <UButton type="submit" :disabled="buttonLoading" color="secondary"
                            class="cursor-pointer dark:text-white"><font-awesome-icon icon="fa-solid fa-check" />
                        </UButton>

                    </div>
                </div>
            </form>
        </template>
    </UModal>


    <UModal v-model:open="editorModal" title="Bo'limni tahrirlash">

        <template #body>
            <form @submit.prevent="editDepartmentFunction">
                <UInput minlength="3" :required="true" maxlength="100" v-model="editDepartment.name" type="text"
                    class="w-[75%] mx-auto block" color="secondary" placeholder="Bo'lim nomi" />
                <div class="mt-4 w-full">
                    <UTextarea minlength="3" :required="true" maxlength="100" v-model="editDepartment.description"
                        class="w-[75%] mx-auto block" color="secondary" placeholder="Bo'lim haqida ma'lumot" />
                    <div class="mt-4 w-full flex justify-end">
                        <!-- <UButton color="neutral" class="cursor-pointer "><font-awesome-icon icon="fa-solid fa-xmark" /></UButton> -->
                        <UButton type="submit" :disabled="buttonLoading" color="secondary"
                            class="cursor-pointer dark:text-white"><font-awesome-icon icon="fa-solid fa-check" />
                        </UButton>

                    </div>
                </div>
            </form>
        </template>
    </UModal>
</template>
<script lang="ts" setup>
definePageMeta({
    layout: "superadmin",
    middleware: ["superadmin-m"]
});

interface IDepartment {
    id: string;
    name: string;
    description: string;
}

interface INewDepartment {
    name: string;
    description: string;
}

const newDepartment = ref<INewDepartment>(
    {
        name: '',
        description: ''
    }
);

const editDepartment = ref<INewDepartment>(
    {
        name: '',
        description: ''
    }
);
const editID = ref<String>('');
const buttonLoading = ref<boolean>(false);
const toast = useToast()

type DepartmentType = [IDepartment[] | undefined, number];
const data = ref<DepartmentType | null>(null)
const adderModal = ref<boolean>(false);
const editorModal = ref<boolean>(false);

const { data: backend, error, status, pending, refresh } =  useApi('/department/all');

// @ts-ignore
watch(backend, (newVal: DepartmentType) => {
    data.value = newVal;
});

const addNewDepartment = async () => {
    buttonLoading.value = true;
    try {
        const { error, data, status } = await useApi('/department/createdepartment', 'post', newDepartment.value);
        if (error.value) {
            if (error.value.statusCode == 409) {
                toast.add({
                    title: "Bunday bo'lim mavjud",
                    color: "error"
                });
            }


        }
        if (status.value == 'success') {
            toast.add({
                title: "Muvaffaqiyatli qo'shildi",
                color: "success"
            });
            newDepartment.value = { name: '', description: '' };
            adderModal.value = false;
            refresh();
        }
    } catch (error) {
        console.log(error)
    }
    finally {
        buttonLoading.value = false;

    }

}


const editDepartmentFunction = async () => {
    buttonLoading.value = true;

    try {
        const { error, data, status } = await useApi(`/department/updatedepartment/${editID.value}`, 'patch', editDepartment.value);
        if (error.value) {
            if (error.value.statusCode == 409) {
                toast.add({
                    title: "Bunday bo'lim mavjud",
                    color: "error"
                });
            }
        }
        if (status.value == 'success') {
            toast.add({
                title: "Muvaffaqiyatli tahrirlandi",
                color: "success"
            });
            editDepartment.value = { name: '', description: '' };
            editID.value = '';
            editorModal.value = false;
            refresh();
        }
    } catch (error) {

    }
    finally {
        buttonLoading.value = false;

    }

}
</script>