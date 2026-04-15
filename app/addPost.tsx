import { postData } from "@/services/api";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

export default function AddPost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const handleSubmit = () => {
    const data = {
      title,
      body,
      userId: 1, 
    };

    postData(data).then((res) => {
      if (res.status === 201) {
        console.log("Post success:", res.data);
        router.back(); 
      } else {
        console.log("error");
      }
    });
  };

  return (
    <View style={{padding:20}}>
      <Text>Title</Text>
      <TextInput
        value={title}
        onChangeText={setTitle}
        style={{borderWidth:1, marginBottom:10}}
      />

      <Text>Body</Text>
      <TextInput
        value={body}
        onChangeText={setBody}
        style={{borderWidth:1, marginBottom:10}}
      />

      <Pressable onPress={handleSubmit} style={{backgroundColor:"green", padding:10}}>
        <Text style={{color:"white"}}>Submit</Text>
      </Pressable>

      <Pressable onPress={() => router.replace("/")} style={{marginTop:10}}>
        <Text>Cancel</Text>
      </Pressable>
    </View>
  );
}