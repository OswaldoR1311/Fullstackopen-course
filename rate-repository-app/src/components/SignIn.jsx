import {TextInput, View, Pressable, Text, StyleSheet} from 'react-native'
import {useFormik} from 'formik';
import * as yup from 'yup'

const validationSchema = yup.object().shape({
    username: yup.string().required('Username is required'),
    password: yup.string().required('Password is required'),
})

const initialValues = {
    username: '',
    password: ''
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
        gap: 12,
        backgroundColor: 'white'
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 4,
        padding: 12,
    },
    inputError: {
        borderColor: '#d73a4a',
    },
    errorText: {
        color: '#d73a4a',
        marginTop: -6
    },
    button: {
        backgroundColor: '#0366d6',
        padding: 14,
        borderRadius: 4,
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
    }
})


const SignInForm = () => {
    const onSubmit = values => console.log(values)

    const formik = useFormik({
        initialValues,
        validationSchema,
        onSubmit
    })

    const showUsernameError = formik.touched.username && formik.errors.username
    const showPasswordError = formik.touched.password && formik.errors.password

    return (
        <View style={styles.container}>
            <TextInput
                style={[styles.input, showUsernameError && styles.inputError]}
                placeholder='Username'
                value={formik.values.username}
                onChangeText={formik.handleChange('username')}
                onBlur={formik.handleBlur('username')}
                autoCapitalize="none"
            />
            {showUsernameError && (
                <Text style={styles.errorText}>{formik.errors.username}</Text>
            )}
            <TextInput
                style={[styles.input, showPasswordError && styles.inputError]}
                placeholder={'Password'}
                value={formik.values.password}
                onChangeText={formik.handleChange('password')}
                onBlur={formik.handleBlur('password')}
                secureTextEntry={true}
            />
            {showPasswordError && (
                <Text style={styles.errorText}>{formik.errors.password}</Text>
            )}
            <Pressable style={styles.button} onPress={formik.handleSubmit}>
                <Text style={styles.buttonText}>
                    Sign in
                </Text>
            </Pressable>
        </View>
    )

}

export default SignInForm;
