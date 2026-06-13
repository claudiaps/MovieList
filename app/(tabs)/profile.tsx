import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import { useEffect, useState } from "react";
import { Alert, Button, Image, StyleSheet, Text, View } from "react-native";

const Profile = () => {
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [location, setLocation] = useState<Location.LocationObject>();

  useEffect(() => {
    async function getCurrentLocation() {
      let { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        Alert.alert("Permissao para acessar a localização negada");
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setLocation(location);
    }

    getCurrentLocation();
  }, []);

  const pickProfileImage = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    console.log(permissionResult);
    if (!permissionResult.granted) {
      Alert.alert(
        "Permissão negada",
        "O app precisa de acesso a galeria/câmera para escolher uma foto de perfil.",
      );
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images", "videos"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    console.log(result);

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  };

  const takeProfileImage = async () => {
    const hasPermission = await ImagePicker.getCameraPermissionsAsync();

    if (!hasPermission.granted) {
      Alert.alert(
        "Permissao negada",
        "O app precisa de permissão para acessar a câmera",
      );
    }

    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert(
        "Permissao negada",
        "O app precisa de permissão para acessar a câmera",
      );
      return;
    }

    let result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    console.log(result);

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  };

  console.log(location);

  return (
    <View style={styles.container}>
      <Text>Perfil</Text>
      <Button title="Escolher foto de perfil" onPress={pickProfileImage} />

      <Button title="Tirar foto de perfil" onPress={takeProfileImage} />

      {profileImage && (
        <Image source={{ uri: profileImage }} style={styles.profileImage} />
      )}

      <Text>Latitude: {location?.coords?.latitude}</Text>
      <Text>Longitude: {location?.coords?.longitude}</Text>
      <Text>Altitude: {location?.coords?.altitude}</Text>
      <Text>Timestamp: {location?.timestamp}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 16,
  },
  profileImage: {
    width: 200,
    height: 200,
    borderRadius: 30,
  },
});

export default Profile;
