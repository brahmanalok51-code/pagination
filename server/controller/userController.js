const User = require("../model/schema")
require("../model/dbconn")

exports.getData =  async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1; // frontend se jo user page number url me pass krega use read kr krne ke liye...agr user koi page number nhi dega to bydefault page number 1 read hoga..
    const limit = parseInt(req.query.limit) || 10; 

    const skip = (page - 1) * limit;  // kitne user ko skip krna hai..i.e page number 3 pr rhege to 20 users skip ho jayege...

    const totalUsers = await User.countDocuments(); 
    const users = await User.find() // find method data get krne ke liye use hota hai yha hm logic lgaye hai ki jo v data ayega unme se previous data ko skip kr do aur limit me data ko laao aur jo v data ayega unhe sort kr do i.e latest data ko show kravo...
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.json({  // sara data leke like users kitne hoge page number kitna hoga current page kon sa hai ye sara data leke frontend ke pass response jayega...
      users,
      totalPages: Math.ceil(totalUsers / limit),
      currentPage: page,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.read = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);     
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
