<template>
    <div class="font-semibold text-[17px]">
        <span>Davomat</span>
    </div>

    <div class="mt-2">
        <div class="flex justify-between items-center">


            <div class="flex gap-2">
                <USelect placeholder="Bo'limni tanlang" :required="true" color="secondary" v-model="departmentString"
                    :items="DepartmentListSearch" class="w-[200px]" />

            </div>
        </div>

    </div>
    <div class="mt-5">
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
                        Lavozim
                    </th>
                    <th scope="col" class="px-6 py-3">
                        Davomat statusi
                    </th>


                    <th scope="col" class="px-6 py-3">
                        Sabab
                    </th>


                </tr>
            </thead>
            <tbody>
                <tr v-for="(value, index) in employeeList" :key="value.index"
                    class="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 border-gray-200">
                    <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                        {{ index + 1 }}
                    </th>


                    <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                        {{ value.lastname }} {{ value.firstname }}
                    </th>



                    <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                        {{ value.position }}
                    </th>


                    <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">

                    </th>


                    <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">

                    </th>
                </tr>

            </tbody>
        </table>
    </div>

</template>
<script setup lang="ts">
import type { SelectItem } from '@nuxt/ui'

interface IEmployeeType {
    id: string;
    firstname: string;
    lastname: string;
    position: string;
    status: boolean;
}
definePageMeta({
    middleware: 'superadmin-m',
    layout: 'superadmin'
});


enum attendance_status {
    // present / absent / late / holiday
    present = 'present', //hozir
    absent = 'absent', //Yo'q
    late = 'late', //Kechikdi
    holiday = 'holiday'//Bayram
}

const attendance_status_select = ref<SelectItem[]>([
    {
        label: 'Keldi',
        value: attendance_status.present
    },
    {
        label: "Kelmagan",
        value: attendance_status.absent,
    },

    {
        label: "Kechikdi",
        value: attendance_status.late
    },
    {
        label: "Bayram kuni",
        value: attendance_status.holiday
    }
])


interface IEmployee {
    id: string,
    firstname: string,
    lastname: string,
    position: string,
    status: attendance_status,
    employeeStatus: string
    reason?: string;
}





const employeeList = ref<IEmployee[]>([])

const callBackend = async (id: string): Promise<IEmployee[] | any> => {
    const response = await fetchApi(`/department/GetEmployeeBydepartment/${id}`, 'GET');
    const { data, headers, status, statusText } = response;
    if (status == 200) {
        if (data[0].length == 0) return [];
        return data[0][0]['employees'];
    }
    return null;
}

const DepartmentList = ref<SelectItem[]>([

]);

const DepartmentListSearch = ref<SelectItem[]>([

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

}

const departmentString = ref<string | number | null>(null);
watch(departmentString, async (newVal, oldVal) => {
    const data = (await callBackend(newVal as string)) as [];
    console.log('kelgan malumot', data);
    if (data) {
        employeeList.value = [];
        data.forEach((element: {
            id: string,
            firstname: string,
            lastname: string,
            status: string,
            position: string
        }) => {

            employeeList.value.push({
                employeeStatus: element?.status,
                firstname: element?.firstname,
                lastname: element?.lastname,
                id: element?.id,
                position: element.position,
                status: attendance_status.present,
                reason: ''
            })
        });
    }
});

</script>