import Item from '../models/Item.js';

export async function getDashboard(req, res) {
  try {
    const [total, lost, found, open, returned] = await Promise.all([
      Item.countDocuments(), Item.countDocuments({ reportType: 'Lost' }), Item.countDocuments({ reportType: 'Found' }),
      Item.countDocuments({ status: 'Open' }), Item.countDocuments({ status: 'Returned' })
    ]);
    return res.json({ totalReports: total, totalLost: lost, totalFound: found, totalOpen: open, totalReturned: returned });
  } catch (error) { return res.status(500).json({ message: error.message }); }
}
