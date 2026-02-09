import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useCallback, useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { styles } from '../component/styles';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

const FirstScreen = ({ navigation }: any) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
const inputWrapper = {
  flexDirection: 'row',
  alignItems: 'center',
  position: 'relative',
};


  const {
    control,
    handleSubmit,
    watch,
    reset,//add reset
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      place: '',
      pass: '',
      confPass: '',
    },
    shouldUnregister: false,
  });
  //useFocuseEffect used
  useFocusEffect(
    useCallback(() => {
      reset();
    }, [])
  );
  const pass = watch('pass')
  return (
    <SafeAreaView>
      <Text style={styles.title}>FirstScreen</Text>
      {/* name */}
      <Controller
        control={control}
        name="name"
        rules={{ required: 'Name is required' }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            placeholder="Enter Name"
            value={value}
            onChangeText={onChange}
            style={styles.inputStyle}
          />
        )}
      />
      {errors.name && <Text style={styles.errorText}>{errors.name.message}</Text>}
      {/* email */}
      <Controller
        control={control}
        name="email"
        rules={{
          required: 'Email is required',
          pattern: {
            value: /^\S+@\S+\.\S+$/,
            message: 'Enter valid email',
          },
        }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            placeholder="Enter Email"
            value={value}
            onChangeText={onChange}
            style={styles.inputStyle}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        )}
      />
      {errors.email && <Text style={styles.errorText}>{errors.email.message}</Text>}
      {/* phone no */}
      <Controller
        control={control}
        name="phone"
        rules={{
          required: 'Phone number is required',
          minLength: { value: 10, message: 'Must be 10 digits' },
          maxLength: { value: 10, message: 'Must be 10 digits' },
        }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            placeholder="Enter Phone No."
            value={value}
            onChangeText={onChange}
            style={styles.inputStyle}
            keyboardType="phone-pad"
          />
        )}
      />
      {errors.phone && <Text style={styles.errorText}>{errors.phone.message}</Text>}
      {/* place */}
      <Controller
        control={control}
        name="place"
        rules={{
          required: 'place is required',
        }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            placeholder="Enter Place"
            value={value}
            onChangeText={onChange}
            style={styles.inputStyle}
            keyboardType="default"
          />
        )}
      />
      {errors.place && <Text style={styles.errorText}>{errors.place.message}</Text>}
      {/* password */}
      {/* password */}
      <Controller
        control={control}
        name="pass"
        rules={{
          required: 'Password is required',
          minLength: { value: 6, message: 'Minimum 6 characters' },
        }}
        render={({ field: { onChange, value } }) => (
          <View style={{ position: 'relative' }}>
            <TextInput
              placeholder="Enter Password"
              value={value}
              onChangeText={onChange}
              style={styles.inputStyle}
              secureTextEntry={!showPassword}
            />

            <TouchableOpacity
              onPress={() => setShowPassword(prev => !prev)}
              style={{
                position: 'absolute',
                right: 15,
                top: 15,
              }}
            >
              <Text>{showPassword ? '🙈' : '👁️'}</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      {errors.pass && <Text style={styles.errorText}>{errors.pass.message}</Text>}

      {/* confirmpassword */}
      {/* confirm password */}
      <Controller
        control={control}
        name="confPass"
        rules={{
          required: 'Confirm password is required',
          validate: value =>
            value === pass || 'Passwords do not match',
        }}
        render={({ field: { onChange, value } }) => (
          <View style={{ position: 'relative' }}>
            <TextInput
              placeholder="Confirm Password"
              value={value}
              onChangeText={onChange}
              style={styles.inputStyle}
              secureTextEntry={!showConfirmPassword}
            ></TextInput>

            <TouchableOpacity
              onPress={() => setShowConfirmPassword(prev => !prev)}
              style={{
                position: 'absolute',
                right: 15,
                top: 15,
              }}
            >
              <Text>{showConfirmPassword ? '🙈' : '👁️'}</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      {errors.confPass && (
        <Text style={styles.errorText}>{errors.confPass.message}</Text>
      )}

      {/* button */}
      <TouchableOpacity
        style={styles.buttonStyle}
        onPress={handleSubmit((data) => {
          navigation.navigate('Second', {
            name: data.name,
            email: data.email,
            phone: data.phone,
            place: data.place,
          });
        })}
      >
        <Text style={styles.buttonText}>Submit</Text>
      </TouchableOpacity>
    </SafeAreaView>
  )
}

export default FirstScreen
