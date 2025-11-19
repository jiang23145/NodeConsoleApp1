const express = require('express');
const router = express.Router();
const { findName ,getAllUsers, insertUser } = require('../serives/serive');
const path = require('path');

//初始话一个'/'路由
router.get('/', async (req,res) => {
    try {
        console.log(req.headers['user-agent']);
        const Path = path.join('D:', 'vscode store', '3', 'NodeConsoleApp1', 'NodeConsoleApp1', 'public', 'template', 'index.html');
        console.log('路径:', Path);
        res.sendFile(Path);
    } catch (err) {
        console.log(err);
        res.status(500).send('服务器内部错误');
    }
});
router.post('/submit', async (req, res) => {
    const { name, mima } = req.body;
    const result = await findName(name);
    const er = result[0];
    console.log(er);
    console.log(er.name);
    if (result.length > 0) {
        res.json({ success:true, redirectUrl:"/wecome"});
        return;
    }
    res.json({ success: flase, redirectUrl: '用户不存在' });
});
router.get('/wecome', async (req, res) => {
    try {
        console.log(req.headers['user-agent']);
        const Path = path.join('D:', 'vscode store', '3', 'NodeConsoleApp1', 'NodeConsoleApp1', 'public', 'template', 'welcome.html');
        console.log('路径:', Path);
        res.sendFile(Path);
    } catch (err) {
        console.log(err);
        res.status(500).send('服务器内部错误');
    }
});
module.exports = router;
      