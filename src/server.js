require('dotenv').config(); //Load env variables
const express = require('express');
const connectDB = require('./config/db');
const userRouter = require('./routes/user.routes');
const cookieParser = require('cookie-parser');
const { notFound, errorHandler } = require('./middlewares/error.middleware');
const channelRouter = require('./routes/channel.routes');
const videoRouter = require('./routes/video.routes');
const notificationRouter = require('./routes/notification.routes');
const playlistRouter = require('./routes/playlist.routes');
const likesRouter = require('./routes/like.routes');
const commentRouter = require('./routes/comment.routes');
const subscriptionRouter = require('./routes/subscription.routes');

//Express Init
const app = express();
const PORT = process.env.PORT || 8000;

//Connect DB
connectDB();

//Middlewares
//Parse JSON and cookies
app.use(cookieParser());
app.use(express.json()); //Pass incoming data

//Routes
app.use('/api/v1/users', userRouter);
app.use('/api/v1/channels', channelRouter);
app.use('/api/v1/videos', videoRouter);
app.use('/api/v1/playlists', playlistRouter);
app.use('/api/v1/notifications', notificationRouter);
app.use('/api/v1/likes', likesRouter);
app.use('/api/v1/comments', commentRouter);
app.use('/api/v1/subscriptions', subscriptionRouter);

//Error handler
app.use(notFound);
app.use(errorHandler);

//Start the server
app.listen(PORT, () => {
  console.log(`[server] The server is running on port ${PORT}`);
});
