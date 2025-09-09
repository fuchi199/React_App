

export interface File extends Blob {
    readonly lastModified: number;
    readonly name: string;
};


//インターフェースはクラスが実装すべきフィールドやメソッドを定義した型
//authSlice.ts
export interface PROPS_AUTHEN {
    email: string;
    password: string;
};

export interface PROPS_PROFILE {
    id: number;
    nickName: string;
    img: File | null;
};

export interface PROPS_NICKNAME {
    nickName: string;
}

//postslice.ts
export interface PROPS_NEWPOST {
    title: string;
    img: File | null;
}

export interface PROPS_LIKED {
    id: number;
    title: string;
    current: number[];
    new: number;
}

export interface PROPS_COMMENT {
    text: string;
    post: number;
}

//Post.ts
export interface PROPS_POST {
    postId: number;
    loginId: number;
    userPost: number;
    title: string;
    imageUrl: string;
    liked: number[];
}