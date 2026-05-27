const nodeMailer = require('nodemailer')

const sendMail = async(to,subject,text)=>{

    //Create Transport :
    const transport = nodeMailer.createTransport({
        service:'gmail',
        auth:{
            user:process.env.EMAIL,
            pass:process.env.APP_PASS
        }
    })


    //send mail:
    try{
        await transport.sendMail({
            from:process.env.EMAIL,
            to,
            subject,
            text
        })
    }catch(err){
        console.log(err.message)
        throw err
    }
}

module.exports = sendMail