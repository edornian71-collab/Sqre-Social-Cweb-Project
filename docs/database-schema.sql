-- Database SQL file to generate the database.

create table Users
(
    userId      INTEGER     not null
        constraint users_userid_pk
            primary key,
    displayName VARCHAR(30) not null,
    bio         VARCHAR(150),
    profilePicture VARCHAR(255)
);

create table Logins
(
    loginId  INTEGER
        constraint logins_loginid_pk
            primary key
        constraint logins_loginid_uq
            unique,
    username VARCHAR(14)  not null
        constraint logins_username_uq
            unique
        on conflict fail,
    password VARCHAR(100) not null,
    userId   INTEGER      not null
        constraint logins_userid_fk
            references Users
);

create table Posts
(
    postId   INTEGER      not null
        constraint posts_postid_pk
            primary key,
    postText VARCHAR(250) not null,
    authorId INTEGER      not null
        constraint posts_authorid_fk
            references Users
);

create table Comments
(
    commentId   INTEGER      not null
        constraint comments_commentid_pk
            primary key,
    commentText VARCHAR(200) not null,
    userId      INTEGER      not null
        constraint comments_userid_fk
            references Users,
    postId      INTEGER      not null
        constraint comments_postid_fk
            references Posts
);