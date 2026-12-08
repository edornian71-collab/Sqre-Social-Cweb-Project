const { Sequelize, DataTypes } = require('sequelize');
const bcrypt = require('bcrypt');
const {hash} = require("bcrypt");
const SALT_ROUNDS = 10;

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: 'database.db'
})

const Login = sequelize.define(
    'Logins',{
    loginId: {
      type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    username: {
        type: DataTypes.STRING(14),
        allowNull: false
    },
    password: {
        type: DataTypes.STRING(60),
        allowNull: false
    },
    userId: {
        type: DataTypes.INTEGER,
        foreignKey: true
    },
}, {timestamps: false});

const User = sequelize.define('Users', {
    userId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    displayName: {
        type: DataTypes.STRING(30),
        allowNull: false
    },
    bio: {
        type: DataTypes.STRING(150)
    },
    profilePicture: {
        type: DataTypes.STRING(255),
    }

}, {timestamps: false});

const Post = sequelize.define('Posts', {
    postId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    postText: {
        type: DataTypes.STRING,
        allowNull: false
    },
    authorId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, { timestamps: false });

const Comment = sequelize.define('Comments', {
    commentId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    commentText: {
        type: DataTypes.STRING(200),
        allowNull: false
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    postId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, { timestamps: false });

Post.hasMany(Comment, { foreignKey: 'postId' });
Comment.belongsTo(Post, { foreignKey: 'postId' });
User.hasMany(Comment, { foreignKey: 'userId' });
Comment.belongsTo(User, { foreignKey: 'userId' });


User.hasOne(Login, { foreignKey: 'userId' });
User.hasOne(Post, { foreignKey: 'authorId' });
Post.belongsTo(User, { foreignKey: 'authorId' });

async function hashPassword(plaintextPassword) {
    try {
        const hash = await bcrypt.hash(plaintextPassword, SALT_ROUNDS);
        return hash;
    } catch(err) {
        console.log(err);
        throw err;
    }
}
async function verifyPassword(plaintextPassword, hash) {
    try {
        return await bcrypt.compare(plaintextPassword, hash);
    } catch(err) {
        console.log(err);
        throw err;
    }
}


async function makeNewUser(username, password, displayName) {
    try {
        const result = await sequelize.transaction(async t => {
            const hashedPassword = await hashPassword(password);
            const newUser = await User.create({
                displayName: displayName
            }, { transaction: t });
            await Login.create({
                username: username,
                password: hashedPassword,
                userId: newUser.userId
            }, { transaction: t });
        });
    } catch (err) {
        throw err;
    }
}
async function signIn(username, password) {
    const user = await Login.findOne({ where: { username } });
    if (!user) return false;
    return await verifyPassword(password, user.password);
}

async function getUserInfo(username) {
    try {
        const user = await Login.findOne({
            where: {
                username: username
            },
            includes: User
        });
        if (!user) {
            return false;
        }

        return {
            userId: user.userId,
            username: user.username,
        };
    } catch(err) {
        console.log(err);
    }
}

async function main() {
    // makeNewUser('SabrzZ', 'password123', 'Mason Doti');
    console.log("Signing in with right credentials:");
    console.log(await signIn('SabrzZ', 'password123'));
    console.log("Signing in with wrong credentials");
    console.log(await signIn('SabrzZ', 'wrongpassword'));

}

async function getAllPosts() {
    return await Post.findAll({
        include: User,
        order: [['postId', 'DESC']]
    });
}

async function createPost(postText, authorId) {
    return await Post.create({
        postText,
        authorId
    });
}

async function getPostsByAuthor(authorId) {
    return await Post.findAll({
        where: {
            authorId: authorId
        },
        include: User,
        order: [['postId', 'DESC']]
    });
}

async function getUser(userId) {
    return await User.findByPk(userId);
}

async function getPost(postId) {
    return await Post.findByPk(postId, { include: User });
}

async function getCommentsByPost(postId) {
    return await Comment.findAll({
        where: { postId },
        include: User,
        order: [['commentId', 'ASC']]
    });
}

async function countCommentsByPost(postId) {
    return await Comment.count({ where: { postId } });
}

async function createComment(commentText, postId, userId) {
    return await Comment.create({ commentText, postId, userId });
}
async function getAllUsers() {
    return await User.findAll({})
}
async function updateUserBio(userId, bio) {
    const user = await User.findByPk(userId);
    if (!user) return false;

    user.bio = bio

    await user.save();
}
async function updateUserProfilePicture(userId, link) {
    const user = await User.findByPk(userId);
    if (!user) return false;
    console.log('found:', user?.toJSON());
    user.profilePicture = link;
    console.log('changed:', user.changed());
    await user.save();
    return true;
}

module.exports = { signIn, makeNewUser, User, getUserInfo, getAllPosts, createPost, getPostsByAuthor, getUser, getAllUsers, updateUserBio, updateUserProfilePicture, getPost, getCommentsByPost, countCommentsByPost, createComment, };
