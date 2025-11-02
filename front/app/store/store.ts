export const useAuth = defineStore('auth', () => {
    const count = ref(0)
    const role = ref<string>('');
    const aceessToken = useCookie('AccessToken');
    const refreshToken = useCookie('RefreshToken');

    // UserData
    const userData = ref({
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

    // *UserData

    function setUserData(data: typeof userData.value) {
        userData.value = data;
    }

    function $reset() {
        count.value = 0
    }
    function increment() {
        count.value++;
    }
    function setRole(newRole: string) {
        role.value = newRole;
    }






    return { count, $reset, increment, setRole, setUserData, userData }
})