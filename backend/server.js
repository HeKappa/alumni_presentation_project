const express = require('express');
const User = require('./models/User');
const Participant = require('./models/Participant');
const mongoose = require('mongoose');
const cors = require('cors');
  // MongoDB connection
  mongoose.connect(process.env.MONGO_URI)
  //mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error(err));

  // Routes
  const app = express();
  app.use(cors());
  app.use(express.json());
  
  app.post('/declare-data', async (req, res) => {
    const { uuid, participation, ageGroup, genderIdentity, country, englishProficiency,
          firstPage, secondPage, thirdPage, fourthPage} = req.body;
    try {
      const newParticipant = new Participant({
        uuid,
        participation,
        age: ageGroup,
        gender: genderIdentity,
        country,
        english: englishProficiency,
        firstPage,
        secondPage,
        thirdPage,
        fourthPage
      });
      await newParticipant.save();
      res.status(201).json({ message: 'Participant data saved successfully.' });
    } catch (error) {
      res.status(500).send(error.message);
    }
  });
  
  app.post('/update-sequence', async (req, res) => {
    const { uuid, page } = req.body;
    console.log(`Received UUID: ${uuid}`);

    try {
        const participant = await Participant.findOne({ uuid: uuid });
        //console.log(`Found Participant: ${participant}`);

        if (!participant) {
            return res.status(404).send('Participant not found');
        }

        // Update the sequence based on which fields are already filled
        if (!participant.firstPage || participant.firstPage == ' ') {
            participant.firstPage = page;
            console.log(`Found page: ${participant.firstPage}`);
        } else if (!participant.secondPage || participant.secondPage == ' ') {
            participant.secondPage = page;
            console.log(`Found page: ${participant.secondPage}`);
        } else if (!participant.thirdPage || participant.thirdPage == ' ') {
            participant.thirdPage = page;
            console.log(`Found page: ${participant.thirdPage}`);
        } else if (!participant.fourthPage || participant.fourthPage == ' ') {
            participant.fourthPage = page;
            console.log(`Found page: ${participant.fourthPage}`);
        }

        await participant.save();
        res.status(200).json(participant);
      } catch (error) {
        console.error(`Error updating sequence for UUID ${uuid}: ${error}`);
        res.status(500).send(error.message);
    }
  });

  app.get('/users', async (req, res) => { 
    try {
      const users = await User.find({});
      console.log("users : ",users);
      res.status(200).json(users);
    } catch (error) {
      res.status(500).send(error.message);
    }
  });
  
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));