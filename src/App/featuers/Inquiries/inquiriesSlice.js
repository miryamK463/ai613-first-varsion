import { createSlice } from '@reduxjs/toolkit';


const initialState = {
  inquiries: [
    {
      id: "12345",
      name: "John Doe",
      email: "John.doe@example.com",
      subject: "Inquiry about product",
      message: "I would like to know more about your product features.",
      status: "open",
      createdAt: "2024-01-15T10:00:00Z",
     
    },
    {
      id: "67890",
      name: "Jane Smith",
      email: "mjjggf@gmail.com",
      subject: "Support needed",
      message: "I am facing issues with my account login.",
      status: "closed",
      createdAt: "2024-02-20T14:30:00Z",
      
    }
  ],
  currentInquiry: null
};

const inquiriesSlice = createSlice({
  name: 'inquiries',
  initialState,
  reducers: {
    addInquiry: (state, action) => {
      state.inquiries.push({
        id: Date.now().toString(),
        name: action.payload.name,
        email: action.payload.email,
        subject: action.payload.subject,
        message: action.payload.message,
        status: 'open',
        createdAt: new Date().toISOString(),
        //screenShots: action.payload.screenShots || []
      });
    },
    updateStatus: (state, action) => {
      const inquiry = state.inquiries.find(i => i.id === action.payload.id);
      if (inquiry) inquiry.status = action.payload.status;
    },
    removeInquiry: (state, action) => {
      state.inquiries = state.inquiries.filter(i => i.id !== action.payload);
    },
    setCurrentInquiry: (state, action) => {
      state.currentInquiry = action.payload;
    },
    updateInquiry: (state, action) => {
  const idx = state.inquiries.findIndex(i => i.id === action.payload.id);
  if (idx !== -1) {
    state.inquiries[idx] = action.payload;
  }
}

  },
});

export const { addInquiry, updateStatus, removeInquiry, setCurrentInquiry ,updateInquiry} = inquiriesSlice.actions;
export default inquiriesSlice.reducer;
