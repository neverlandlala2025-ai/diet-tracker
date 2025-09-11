const faunadb = require('faunadb');
const q = faunadb.query;

// 初始化数据库客户端
const client = new faunadb.Client({
  secret: process.env.FAUNA_SECRET,
  domain: 'db.fauna.com'
});

exports.handler = async (event) => {
  try {
    // 解析前端数据
    const data = JSON.parse(event.body);
    
    // 保存到数据库
    const response = await client.query(
      q.Create(
        q.Collection('meals'),
        { 
          data: {
            userId: data.userId,
            foods: data.foods,
            totalCalory: data.totalCalory,
            createdAt: new Date().toISOString()
          }
        }
      )
    );

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true })
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message })
    };
  }
};