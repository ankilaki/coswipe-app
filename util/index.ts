import storage from "@react-native-firebase/storage";

export function isStrongPassword(password: string) {
    // Check if password length is at least 8 characters
    if (password.length < 8) {
        throw new Error('Password must be at least 8 Characters');
    }

    // Check if password contains at least one uppercase letter
    if (!/[A-Z]/.test(password)) {
        throw new Error('Password must contain at least one uppercase letter');
    }

    // Check if password contains at least one lowercase letter
    if (!/[a-z]/.test(password)) {
        throw new Error('Password must contain at least one lowercase letter');
    }

    // Check if password contains at least one digit
    if (!/\d/.test(password)) {
        throw new Error('Password must contain at least one number');
    }

    // Check if password contains at least one special character
    if (!/[^A-Za-z0-9]/.test(password)) {
        throw new Error('Password must contain at least one special character');
    }

    // All checks passed, password is strong
    return true;
}

export async function uploadImageAsync(uri: string, fileName: string) {
    // Why are we using XMLHttpRequest? See:
    // https://github.com/expo/expo/issues/2402#issuecomment-443726662
    // const blobv: Blob = await new Promise((resolve, reject) => {
    //   const xhr = new XMLHttpRequest();
    //   xhr.onload = function () {
    //     resolve(xhr.response);
    //   };
    //   xhr.onerror = function (e) {
    //     console.log(e);
    //     reject(new TypeError("Network request failed"));
    //   };
    //   xhr.responseType = "blob";
    //   xhr.open("GET", uri, true);
    //   xhr.send(null);
    // });
  
    const fileRef = storage().ref(fileName);
    const result = await fileRef.putFile(uri);
  
    return await fileRef.getDownloadURL();
  }
