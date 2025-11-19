const express = require('express');
const router = express.Router();
const { getAllUsers, insertUser } = require('../serives/serive');

router.post('/check', async (req, res) => {
    const { name, mima, queding } = req.body;
    console.log(req.body); // 打印实际收到的数据)
    // 简单校验
    if (!name || !mima || !queding) {
        return res.status(400).json({ success: false, message: '参数缺失', data: null });
    }
    if (mima !== queding) {
        return res.status(400).json({ success: false, message: '两次密码不一致', data: null });
    }
    res.setHeader('Content-Type', 'application/json;charset=utf-8'); // 确保响应头中包含正确的字符集
    res.json({ success: true, message: '成功', data: { name, mima } })

});

// 向数据库注册我的信息
router.post('/register', async (req, res) => {
    console.log(typeof req.body);// 打印实际收到的数据
    console.log(req.body);
    const { message, data,success } = req.body; 
    if (!success) {
      
            return res.status(400).json({ success: false, message: '注册失败' });
        }
    console.log(data.name, data.mima);
    console.log(typeof data.name);
    try {

        const result = await insertUser(data.name, data.mima);
        res.json({ success: true, message: '注册成功', data: result });
    } catch (error) {
        res.status(500).json({ success: false, message: '数据库错误', error: error.message });
    }
});

const path = require('path');

router.get('/register', async (req, res) => {
    try {
        const Path = path.join('D:', 'vscode store', '3', 'NodeConsoleApp1', 'NodeConsoleApp1', 'public', 'template', 'register1.html');
        console.log('路径:', Path); // 输出路径

        res.sendFile(Path);
    } catch (err) {
        console.log(err);
        res.status(500).send('服务器内部错误');
    }
});
 
    module.exports = router;