import { getPostDetail, getUserDetail, getComments } from "@/services/api";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";

export default function PostDetail() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const { userId } =  useLocalSearchParams<{ userId: string }>();

    const [user,setUser] = useState<any>(null);
    const [post,setPost] = useState<any>(null);
    const [comments, setComments] = useState<any[]>([]);

    useEffect(()=>{
        if (id) {
            getPostDetailData();
            getUserData();
            getCommentsData();
        }
    }, []);

    const getCommentsData = () => {
    getComments(Number(id)).then((res) => {
        if(res.status === 200){
            setComments(res.data);
        }
    });
    };

    const getPostDetailData = () => {
        getPostDetail(Number(id)).then((res) =>{
            if(res.status === 200) {
                console.log(res.data);
            }else{
                console.log("error");
            }
        });
    };

    const getUserData = () => {
        getPostDetail(Number(id)).then((res) =>{
            if(res.status === 200) {
                setPost(res.data);
                console.log(res.data);
            }else{
                console.log("error");
            }
        });
    };

    return (
        <View style={{flex: 1, justifyContent: "center", alignItems: "center", }} >
            <Text style={{textAlign:"center",fontWeight:"bold"}}>{post?.title}</Text>
            <Text style={{textAlign:"center"}}>{post?.body}</Text>
            <Text style={{ marginTop: 10 }}>Post Created By</Text>
            <Text>Name: {user?.name}</Text>
            <Text>Email: {user?.email}</Text>
            <Text style={{ marginTop: 20, fontWeight: "bold" }}>Comments</Text>
            {comments.map((comment) => (
            <View key={comment.id} style={{marginTop:10, borderWidth:1, padding:5}}>
            <Text>Name: {comment.name}</Text>
            <Text>Email: {comment.email}</Text>
            <Text>{comment.body}</Text>
            </View>
            ))}
        </View>
    );
}